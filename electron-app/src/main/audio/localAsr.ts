import { app, utilityProcess, type UtilityProcess } from "electron";
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import {
  ASR_MODEL_ID,
  ASR_MODEL_URLS,
  type AsrState,
} from "../../shared/types";

const execFileAsync = promisify(execFile);

interface AsrCallbacks {
  onState: (state: AsrState) => void;
  onPartial: (text: string) => void;
  onFinal: (text: string) => void;
}

function requiredFilesPresent(directory: string): boolean {
  if (!fs.existsSync(directory)) {
    return false;
  }
  const files = fs.readdirSync(directory);
  const has = (prefix: string) =>
    files.some((file) => file.startsWith(prefix) && file.endsWith(".onnx"));
  return (
    files.includes("tokens.txt") &&
    has("encoder") &&
    has("decoder") &&
    has("joiner")
  );
}

function findModelRoot(directory: string): string | null {
  if (requiredFilesPresent(directory)) {
    return directory;
  }
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) {
      continue;
    }
    const candidate = path.join(directory, entry.name);
    if (requiredFilesPresent(candidate)) {
      return candidate;
    }
  }
  return null;
}

export class LocalAsrService {
  readonly modelPath: string;
  private readonly callbacks: AsrCallbacks;
  private proc: UtilityProcess | null = null;
  private state: AsrState;
  private listening = false;
  private loadingPromise: Promise<void> | null = null;

  constructor(userDataDir: string, callbacks: AsrCallbacks) {
    this.callbacks = callbacks;
    this.modelPath = path.join(
      userDataDir,
      "local-asr",
      "models",
      ASR_MODEL_ID,
    );
    const installed = requiredFilesPresent(this.modelPath);
    this.state = installed
      ? { status: "ready", modelPath: this.modelPath }
      : {
          status: "missing",
          detail: "首次使用需要下载约 169 MB 的本地语音识别模型",
          modelPath: this.modelPath,
        };
  }

  get status(): AsrState {
    return { ...this.state };
  }

  private setState(next: Partial<AsrState>): void {
    this.state = { ...this.state, ...next };
    this.callbacks.onState(this.status);
  }

  async startListening(): Promise<void> {
    if (!requiredFilesPresent(this.modelPath)) {
      this.setState({ status: "missing" });
      throw new Error("本地语音识别模型尚未下载");
    }
    await this.ensureWorker();
    this.listening = true;
    this.setState({ status: "listening", detail: undefined, progress: undefined });
  }

  stopListening(): void {
    if (!this.listening) {
      return;
    }
    this.listening = false;
    try {
      this.proc?.postMessage({ type: "reset" });
    } catch {
      // 进程可能已退出
    }
    if (requiredFilesPresent(this.modelPath)) {
      this.setState({ status: "ready", detail: undefined });
    }
  }

  async selfTest(): Promise<{ ok: boolean; message: string }> {
    if (!requiredFilesPresent(this.modelPath)) {
      return { ok: false, message: "模型尚未下载" };
    }
    try {
      const startedAt = Date.now();
      await this.ensureWorker();
      return {
        ok: true,
        message: `本地识别引擎正常（加载耗时 ${Date.now() - startedAt} ms）`,
      };
    } catch (error) {
      return {
        ok: false,
        message: error instanceof Error ? error.message : String(error),
      };
    }
  }

  feed(samples: Float32Array): void {
    if (!this.listening || !this.proc) {
      return;
    }
    this.proc.postMessage({ type: "audio", samples });
  }

  shutdown(): void {
    this.listening = false;
    const proc = this.proc;
    this.proc = null;
    this.loadingPromise = null;
    if (proc) {
      try {
        proc.kill();
      } catch {
        // 忽略退出阶段错误
      }
    }
  }

  async downloadModel(): Promise<{ ok: boolean; error?: string }> {
    if (this.state.status === "downloading") {
      return { ok: false, error: "模型正在下载中" };
    }
    if (requiredFilesPresent(this.modelPath)) {
      this.setState({ status: "ready" });
      return { ok: true };
    }
    this.setState({ status: "downloading", progress: 0, detail: "正在连接下载地址…" });
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "hireme-asr-"));
    let lastError = "下载失败";
    try {
      for (const url of ASR_MODEL_URLS) {
        try {
          const zipPath = path.join(tempDir, "model.zip");
          await this.downloadToFile(url, zipPath);
          this.setState({ detail: "正在解压模型…", progress: 100 });
          const extractDir = path.join(tempDir, "extract");
          fs.mkdirSync(extractDir, { recursive: true });
          await execFileAsync("/usr/bin/unzip", ["-oq", zipPath, "-d", extractDir]);
          const root = findModelRoot(extractDir);
          if (!root) {
            throw new Error("压缩包内未找到模型文件");
          }
          fs.mkdirSync(path.dirname(this.modelPath), { recursive: true });
          const staging = `${this.modelPath}.installing`;
          fs.rmSync(staging, { recursive: true, force: true });
          fs.cpSync(root, staging, { recursive: true });
          fs.rmSync(this.modelPath, { recursive: true, force: true });
          fs.renameSync(staging, this.modelPath);
          if (!requiredFilesPresent(this.modelPath)) {
            throw new Error("模型文件不完整");
          }
          this.setState({ status: "ready", detail: undefined, progress: undefined });
          return { ok: true };
        } catch (error) {
          lastError = error instanceof Error ? error.message : String(error);
          console.warn("[local-asr] 下载源失败：", url, lastError);
        }
      }
      this.setState({ status: "error", detail: lastError, progress: undefined });
      return { ok: false, error: lastError };
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  }

  private async downloadToFile(url: string, destination: string): Promise<void> {
    const response = await fetch(url, { redirect: "follow" });
    if (!response.ok || !response.body) {
      throw new Error(`HTTP ${response.status}`);
    }
    const total = Number(response.headers.get("content-length") ?? 0);
    const reader = response.body.getReader();
    const stream = fs.createWriteStream(destination);
    let received = 0;
    let lastReport = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        if (!value) {
          continue;
        }
        stream.write(Buffer.from(value));
        received += value.byteLength;
        const now = Date.now();
        if (total > 0 && now - lastReport > 300) {
          lastReport = now;
          const progress = Math.min(99, Math.round((received / total) * 100));
          this.setState({ progress, detail: `正在下载模型 ${progress}%` });
        }
      }
    } finally {
      await new Promise<void>((resolve, reject) => {
        stream.end(() => resolve());
        stream.on("error", reject);
      });
    }
    if (received < 1024 * 1024) {
      throw new Error("下载文件异常过小");
    }
  }

  private ensureWorker(): Promise<void> {
    if (this.proc) {
      return this.loadingPromise ?? Promise.resolve();
    }
    if (this.loadingPromise) {
      return this.loadingPromise;
    }
    this.setState({ status: "loading", detail: "正在加载本地识别模型…", progress: undefined });
    const workerPath = path.join(app.getAppPath(), "dist", "main", "asr-worker.cjs");
    this.loadingPromise = new Promise<void>((resolve, reject) => {
      let settled = false;
      let proc: UtilityProcess | null = null;
      const finish = (error?: Error) => {
        if (settled) {
          return;
        }
        settled = true;
        clearTimeout(timer);
        if (error) {
          this.loadingPromise = null;
          if (proc) {
            try {
              proc.kill();
            } catch {
              // 忽略退出阶段错误
            }
          }
          if (this.proc === proc) {
            this.proc = null;
          }
          this.setState({ status: "error", detail: error.message });
          reject(error);
        } else {
          this.setState({ status: "ready", detail: undefined });
          resolve();
        }
      };
      const timer = setTimeout(() => finish(new Error("加载本地识别模型超时")), 45000);
      try {
        proc = utilityProcess.fork(workerPath, [], {
          serviceName: "HireMe Local ASR",
          stdio: "inherit",
        });
      } catch (error) {
        finish(error instanceof Error ? error : new Error(String(error)));
        return;
      }
      this.proc = proc;
      proc.on("message", (raw: unknown) => {
        const message = raw as {
          type?: string;
          text?: string;
          message?: string;
        };
        if (message?.type === "ready") {
          console.log("[local-asr] 模型加载完成");
          finish();
        } else if (message?.type === "failed" || message?.type === "error") {
          const error = message.message || "本地识别进程出错";
          if (!settled) {
            finish(new Error(error));
          } else {
            this.setState({ status: "error", detail: error });
            this.listening = false;
            try {
              proc?.kill();
            } catch {
              // 忽略
            }
          }
        } else if (message?.type === "partial" && message.text) {
          this.callbacks.onPartial(message.text);
        } else if (message?.type === "final" && message.text) {
          this.callbacks.onFinal(message.text);
        }
      });
      proc.on("exit", (code) => {
        if (this.proc === proc) {
          this.proc = null;
          this.loadingPromise = null;
          if (!settled) {
            finish(new Error(`本地识别进程退出（${code}）`));
          } else if (this.listening) {
            this.listening = false;
            this.setState({
              status: "error",
              detail: `本地识别进程已退出（${code}）`,
            });
          }
        }
      });
      proc.postMessage({
        type: "init",
        modelDir: this.modelPath,
        threads: Math.min(4, Math.max(1, Math.floor(os.cpus().length / 2))),
      });
    });
    return this.loadingPromise;
  }
}
