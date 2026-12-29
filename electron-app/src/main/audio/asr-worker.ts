import fs from "node:fs";
import path from "node:path";

interface ParentPort {
  on(event: "message", listener: (event: { data: unknown }) => void): void;
  postMessage(message: unknown): void;
}

interface InitMessage {
  type: "init";
  modelDir: string;
  threads?: number;
}

interface AudioMessage {
  type: "audio";
  samples: Float32Array;
}

interface ResetMessage {
  type: "reset";
}

type WorkerMessage = InitMessage | AudioMessage | ResetMessage;

const rawParentPort = (process as unknown as { parentPort?: ParentPort }).parentPort;

if (!rawParentPort) {
  throw new Error("asr-worker 必须在 Electron utilityProcess 中运行");
}
const port: ParentPort = rawParentPort;

let recognizer: any = null;
let stream: any = null;
let lastText = "";
let lastHits = 0;

function findModelFile(modelDir: string, prefix: string): string {
  const files = fs.readdirSync(modelDir);
  const pattern = new RegExp(`^${prefix}.*\\.onnx$`);
  const candidates = files.filter((file) => pattern.test(file)).sort();
  const chosen =
    candidates.find((file) => file.includes(".int8.")) ?? candidates[0];
  if (!chosen) {
    throw new Error(`模型目录缺少 ${prefix}*.onnx 文件：${modelDir}`);
  }
  return path.join(modelDir, chosen);
}

function createSession(modelDir: string, threads: number): void {
  const sherpa = require("sherpa-onnx-node") as {
    OnlineRecognizer: new (config: unknown) => any;
  };
  const tokens = path.join(modelDir, "tokens.txt");
  if (!fs.existsSync(tokens)) {
    throw new Error(`模型目录缺少 tokens.txt：${modelDir}`);
  }
  recognizer = new sherpa.OnlineRecognizer({
    featConfig: {
      sampleRate: 16000,
      featureDim: 80,
    },
    modelConfig: {
      transducer: {
        encoder: findModelFile(modelDir, "encoder"),
        decoder: findModelFile(modelDir, "decoder"),
        joiner: findModelFile(modelDir, "joiner"),
      },
      tokens,
      numThreads: Math.max(1, Math.min(4, threads)),
      provider: "cpu",
      debug: 0,
    },
    decodingMethod: "greedy_search",
    enableEndpoint: 1,
    rule1MinTrailingSilence: 1.2,
    rule2MinTrailingSilence: 0.65,
    rule3MinUtteranceLength: 20,
  });
  stream = recognizer.createStream();
  lastText = "";
  lastHits = 0;
}

function cleanText(value: string): string {
  return value
    .trim()
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, " ");
}

function emitPartial(text: string): void {
  if (!text || text === lastText) {
    return;
  }
  lastText = text;
  port.postMessage({ type: "partial", text });
}

function feedAudio(samples: Float32Array): void {
  if (!recognizer || !stream || samples.length === 0) {
    return;
  }
  stream.acceptWaveform({ samples, sampleRate: 16000 });

  let decoded = false;
  while (recognizer.isReady(stream)) {
    recognizer.decode(stream);
    decoded = true;
    if (recognizer.isEndpoint(stream)) {
      break;
    }
  }
  if (!decoded && lastHits === 0) {
    return;
  }
  lastHits++;

  const result = recognizer.getResult(stream) as { text?: string };
  const text = cleanText(result.text ?? "");
  if (recognizer.isEndpoint(stream)) {
    if (text) {
      port.postMessage({ type: "final", text });
    }
    recognizer.reset(stream);
    lastText = "";
    return;
  }
  emitPartial(text);
}

port.on("message", (event) => {
  const message = event.data as WorkerMessage;
  if (!message || typeof message !== "object") {
    return;
  }
  try {
    if (message.type === "init") {
      const startedAt = Date.now();
      createSession(message.modelDir, message.threads ?? 2);
      port.postMessage({
        type: "ready",
        elapsedMs: Date.now() - startedAt,
      });
      return;
    }
    if (message.type === "audio") {
      const samples =
        message.samples instanceof Float32Array
          ? message.samples
          : new Float32Array(message.samples ?? []);
      feedAudio(samples);
      return;
    }
    if (message.type === "reset") {
      if (recognizer && stream) {
        recognizer.reset(stream);
      }
      lastText = "";
      lastHits = 0;
    }
  } catch (error) {
    port.postMessage({
      type: "error",
      message: error instanceof Error ? error.message : String(error),
    });
  }
});
