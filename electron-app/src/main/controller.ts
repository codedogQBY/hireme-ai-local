import { randomUUID } from "node:crypto";
import {
  IPC,
} from "../shared/ipc";
import {
  type AppSettings,
  type AsrState,
  type AudioState,
  type DeepPartial,
  type OverlayRuntimeState,
  type OverlaySettings,
  type PublicState,
  type QaKind,
  type SessionMode,
  type SessionRecord,
  type ToastMessage,
} from "../shared/types";
import {
  chatOnce,
  chatStream,
  testConnection,
  validateCustomApi,
} from "./ai/client";
import {
  buildAnswerMessages,
  buildHotwordsMessages,
  buildResumeSectionsMessages,
  buildScreenshotMessages,
} from "./ai/prompts";
import { AudioCaptureService } from "./audio/audioCapture";
import { LocalAsrService } from "./audio/localAsr";
import { importResumeFile } from "./resumeParser";
import { capturePrimaryDisplay } from "./screenshot";
import { LocalStore } from "./store";
import type { WindowManager } from "./windows";

interface ActiveAnswer {
  id: string;
  question: string;
  kind: QaKind;
  buffer: string;
  controller: AbortController;
}

function formatSessionTitle(timestamp: number): string {
  const date = new Date(timestamp);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hour = String(date.getHours()).padStart(2, "0");
  const minute = String(date.getMinutes()).padStart(2, "0");
  return `${month}-${day} ${hour}:${minute} 面试`;
}

function isSubstantiveQuestion(text: string): boolean {
  const compact = text.replace(/[\s，。？！、,.?!]/g, "");
  if (/^[嗯啊哦呃唉哈哟]+$/.test(compact)) {
    return false;
  }
  if (/[a-z]/i.test(text) && !/[\u4e00-\u9fff]/.test(text)) {
    return text.trim().split(/\s+/).length >= 2;
  }
  return compact.length >= 5;
}

function cleanModelText(value: string): string {
  return value
    .replace(/^```(?:markdown|md)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

export class AppController {
  private readonly store: LocalStore;
  private readonly windows: WindowManager;
  private readonly version: string;
  private readonly audioCapture = new AudioCaptureService();
  private readonly localAsr: LocalAsrService;
  private activeSession: SessionRecord | null = null;
  private asrState: AsrState;
  private audioState: AudioState;
  private overlayAnswer = "";
  private overlayStreaming = false;
  private overlayQuestion = "";
  private overlayError: string | undefined;
  private transcriptFinal = "";
  private transcriptPartial = "";
  private currentAnswer: ActiveAnswer | null = null;
  private pendingQuestionTimer: NodeJS.Timeout | null = null;
  private pendingQuestion = "";
  private lastFinalText = "";
  private lastFinalAt = 0;

  constructor(
    store: LocalStore,
    windows: WindowManager,
    userDataDir: string,
    version: string,
  ) {
    this.store = store;
    this.windows = windows;
    this.version = version;
    this.audioState = {
      capturing: false,
      source: store.settings.audioSource,
    };
    this.localAsr = new LocalAsrService(userDataDir, {
      onState: (state) => {
        this.asrState = state;
        this.notifyAll();
      },
      onPartial: (text) => {
        this.transcriptPartial = text;
        this.notifyOverlay();
      },
      onFinal: (text) => this.handleFinalTranscript(text),
    });
    this.asrState = this.localAsr.status;
  }

  getState(): PublicState {
    const sessions = this.store.sessions.filter(
      (session) => session.id !== this.activeSession?.id,
    );
    return {
      settings: structuredClone(this.store.settings),
      sessions: structuredClone(sessions),
      activeSession: this.activeSession
        ? structuredClone(this.activeSession)
        : null,
      asr: { ...this.asrState },
      audio: { ...this.audioState },
      overlayVisible: this.windows.overlayVisible,
      platform: process.platform,
      version: this.version,
    };
  }

  getOverlayState(): OverlayRuntimeState {
    return {
      visible: this.windows.overlayVisible,
      clickThrough: this.store.settings.overlay.clickThrough,
      answer: this.overlayAnswer,
      streaming: this.overlayStreaming,
      lastQuestion: this.overlayQuestion,
      transcript: this.transcriptFinal,
      transcriptPartial: this.transcriptPartial,
      error: this.overlayError,
      mode: this.activeSession?.mode ?? null,
      activeSessionId: this.activeSession?.id ?? null,
      asr: { ...this.asrState },
      audio: { ...this.audioState },
      overlay: structuredClone(this.store.settings.overlay),
      sessionsCount: this.store.sessions.filter(
        (session) => session.id !== this.activeSession?.id,
      ).length,
    };
  }

  saveSettings(patch: DeepPartial<AppSettings>): PublicState {
    const previousSource = this.store.settings.audioSource;
    this.store.updateSettings(patch);
    this.windows.applyOverlaySettings(this.store.settings.overlay);
    if (
      patch.audioSource &&
      patch.audioSource !== previousSource &&
      this.activeSession?.mode === "copilot" &&
      this.audioCapture.active
    ) {
      void this.restartAudioCapture();
    }
    this.notifyAll();
    return this.getState();
  }

  async startSession(
    mode: SessionMode,
  ): Promise<{ ok: boolean; error?: string }> {
    const apiIssue = this.apiConfigIssue();
    if (apiIssue) {
      return { ok: false, error: apiIssue };
    }
    if (mode !== "copilot" && mode !== "solver") {
      return { ok: false, error: "无效的会话模式" };
    }
    if (
      mode === "copilot" &&
      this.localAsr.status.status === "missing"
    ) {
      return {
        ok: false,
        error: "本地语音识别模型尚未下载，请先在设置页下载模型",
      };
    }
    if (this.activeSession) {
      await this.stopSession();
    }
    const now = Date.now();
    this.activeSession = {
      id: randomUUID(),
      title: formatSessionTitle(now),
      mode,
      startedAt: now,
      endedAt: null,
      entries: [],
    };
    this.transcriptFinal = "";
    this.transcriptPartial = "";
    this.overlayQuestion = "";
    this.overlayAnswer = "";
    this.overlayError = undefined;
    this.overlayStreaming = false;
    this.lastFinalText = "";
    this.windows.showOverlay(this.store.settings.overlay);
    this.notifyAll();

    if (mode === "copilot") {
      await this.startAudioPipeline();
    }
    return { ok: true };
  }

  async stopSession(): Promise<PublicState> {
    this.clearPendingQuestion();
    this.cancelCurrentAnswer();
    this.localAsr.stopListening();
    await this.audioCapture.stop();
    this.audioState = {
      capturing: false,
      source: this.store.settings.audioSource,
    };
    if (this.activeSession) {
      if (this.activeSession.entries.length > 0) {
        this.activeSession.endedAt = Date.now();
        this.store.addSession(structuredClone(this.activeSession));
      }
      this.activeSession = null;
    }
    this.transcriptFinal = "";
    this.transcriptPartial = "";
    this.overlayQuestion = "";
    this.overlayAnswer = "";
    this.overlayError = undefined;
    this.overlayStreaming = false;
    this.windows.hideOverlay();
    this.notifyAll();
    return this.getState();
  }

  async ask(
    question: string,
    kind: QaKind = "manual",
  ): Promise<{ ok: boolean; error?: string }> {
    const trimmed = question.trim();
    if (!trimmed) {
      return { ok: false, error: "请输入问题" };
    }
    if (!this.activeSession) {
      return { ok: false, error: "请先开始面试" };
    }
    const issue = this.apiConfigIssue();
    if (issue) {
      this.overlayError = issue;
      this.notifyOverlay();
      this.addToast("error", issue);
      return { ok: false, error: issue };
    }
    this.clearPendingQuestion();
    const recentTurns = this.activeSession.entries.slice(-2).map((entry) => ({
      question: entry.question,
      answer: entry.answer,
    }));
    return this.runAnswer(trimmed, kind, (settings) =>
      buildAnswerMessages(settings, trimmed, recentTurns, kind),
    );
  }

  async askLatest(): Promise<{ ok: boolean; error?: string }> {
    const question = (
      this.transcriptFinal ||
      this.overlayQuestion ||
      this.transcriptPartial
    ).trim();
    if (!question) {
      return { ok: false, error: "当前还没有面试官问题" };
    }
    return this.ask(question, "copilot");
  }

  async solveScreenshot(
    prompt = "",
  ): Promise<{ ok: boolean; error?: string }> {
    if (!this.activeSession) {
      return { ok: false, error: "请先开始面试" };
    }
    const issue = this.apiConfigIssue();
    if (issue) {
      this.overlayError = issue;
      this.notifyOverlay();
      return { ok: false, error: issue };
    }
    let image: string;
    try {
      image = await capturePrimaryDisplay();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.overlayError = message;
      this.notifyOverlay();
      this.addToast("error", message);
      return { ok: false, error: message };
    }
    const question = prompt.trim() || "请解答截图中的题目或报错。";
    return this.runAnswer(question, "screenshot", (settings) =>
      buildScreenshotMessages(settings, question, image),
    );
  }

  cancelAnswer(): void {
    this.cancelCurrentAnswer();
    this.overlayStreaming = false;
    this.notifyOverlay();
  }

  async testCustomApi(
    config: AppSettings["customApi"],
  ): Promise<{ ok: boolean; message: string }> {
    return testConnection(config);
  }

  async expandHotwords(): Promise<{
    ok: boolean;
    terms?: string[];
    error?: string;
  }> {
    const issue = this.apiConfigIssue();
    if (issue) {
      return { ok: false, error: issue };
    }
    try {
      const text = await chatOnce(
        this.store.settings.customApi,
        buildHotwordsMessages(this.store.settings),
        { maxTokens: 350, temperature: 0.2 },
      );
      const terms = text
        .split(/[,，、\n]/)
        .map((term) => term.trim().replace(/^[-*\d.、\s]+/, ""))
        .filter((term) => term.length >= 2 && term.length <= 30);
      if (terms.length === 0) {
        return { ok: false, error: "AI 没有返回有效热词" };
      }
      const existing = new Set(
        this.store.settings.hotwords.map((term) => term.toLowerCase()),
      );
      const added = terms.filter((term) => !existing.has(term.toLowerCase()));
      this.store.updateSettings({
        hotwords: [...this.store.settings.hotwords, ...added].slice(0, 200),
      });
      this.notifyAll();
      return { ok: true, terms: added };
    } catch (error) {
      return {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  async splitResume(): Promise<{ ok: boolean; text?: string; error?: string }> {
    const issue = this.apiConfigIssue();
    if (issue) {
      return { ok: false, error: issue };
    }
    const resume = this.store.settings.resumeText.trim();
    if (resume.length < 300) {
      return { ok: false, error: "简历内容太短（至少 300 字）" };
    }
    if (/^##[^#\n]/m.test(resume)) {
      return { ok: false, error: "简历里已经有 Markdown 章节标题" };
    }
    try {
      const text = await chatOnce(
        this.store.settings.customApi,
        buildResumeSectionsMessages(resume),
        {
          maxTokens: Math.min(6000, Math.ceil(resume.length * 1.5)),
          temperature: 0,
        },
      );
      const cleaned = cleanModelText(text);
      if (!cleaned) {
        return { ok: false, error: "AI 没有返回内容" };
      }
      return { ok: true, text: cleaned };
    } catch (error) {
      return {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  async importResume(): Promise<{
    ok: boolean;
    text?: string;
    fileName?: string;
    error?: string;
  }> {
    return importResumeFile(this.windows.mainWindow);
  }

  deleteSession(id: string): PublicState {
    this.store.deleteSession(id);
    this.notifyAll();
    return this.getState();
  }

  clearHistory(): PublicState {
    this.store.clearSessions();
    this.notifyAll();
    return this.getState();
  }

  showOverlay(): void {
    this.windows.showOverlay(this.store.settings.overlay);
    this.notifyAll();
  }

  hideOverlay(): void {
    this.windows.hideOverlay();
    this.notifyAll();
  }

  toggleOverlay(): void {
    this.windows.toggleOverlay(this.store.settings.overlay);
    this.notifyAll();
  }

  setClickThrough(enabled: boolean): void {
    this.store.updateSettings({ overlay: { clickThrough: enabled } });
    this.windows.applyOverlaySettings(this.store.settings.overlay);
    this.notifyAll();
  }

  updateOverlaySettings(patch: Partial<OverlaySettings>): void {
    this.store.updateSettings({ overlay: patch });
    this.windows.applyOverlaySettings(this.store.settings.overlay);
    this.notifyAll();
  }

  handleOverlayBounds(bounds: Partial<OverlaySettings>): void {
    this.store.updateSettings({ overlay: bounds });
  }

  handleOverlayVisibilityChanged(): void {
    this.notifyAll();
  }

  async testLocalAsr(): Promise<{ ok: boolean; message: string }> {
    const result = await this.localAsr.selfTest();
    this.asrState = this.localAsr.status;
    this.notifyAll();
    return result;
  }

  async downloadAsrModel(): Promise<{ ok: boolean; error?: string }> {
    const result = await this.localAsr.downloadModel();
    this.asrState = this.localAsr.status;
    this.notifyAll();
    return result;
  }

  handleOverlayShortcut(action: "answer" | "screenshot" | "click-through"): void {
    if (action === "answer") {
      void this.askLatest();
    } else if (action === "screenshot") {
      void this.solveScreenshot();
    } else if (action === "click-through") {
      this.setClickThrough(!this.store.settings.overlay.clickThrough);
    }
  }

  shutdown(): void {
    this.clearPendingQuestion();
    this.cancelCurrentAnswer();
    this.localAsr.shutdown();
    void this.audioCapture.stop();
    if (this.activeSession && this.activeSession.entries.length > 0) {
      this.activeSession.endedAt = Date.now();
      this.store.addSession(structuredClone(this.activeSession));
    }
  }

  private async startAudioPipeline(): Promise<void> {
    const source = this.store.settings.audioSource;
    try {
      await this.localAsr.startListening();
      this.audioState = { capturing: true, source };
      this.notifyAll();
      await this.audioCapture.start(source, {
        onChunk: (samples) => this.localAsr.feed(samples),
        onError: (message) => {
          this.audioState = { capturing: false, source, error: message };
          this.addToast("error", `音频采集失败：${message}`);
          this.notifyAll();
        },
        onEnded: () => {
          this.audioState = { capturing: false, source };
          this.localAsr.stopListening();
          this.notifyAll();
        },
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.audioState = { capturing: false, source, error: message };
      this.addToast("error", `音频采集启动失败：${message}`);
    }
    this.asrState = this.localAsr.status;
    this.notifyAll();
  }

  private async restartAudioCapture(): Promise<void> {
    if (!this.activeSession || this.activeSession.mode !== "copilot") {
      return;
    }
    await this.audioCapture.stop();
    this.localAsr.stopListening();
    this.audioState = {
      capturing: false,
      source: this.store.settings.audioSource,
    };
    await this.startAudioPipeline();
  }

  private handleFinalTranscript(text: string): void {
    const cleaned = text.trim();
    if (!cleaned) {
      return;
    }
    const now = Date.now();
    if (cleaned === this.lastFinalText && now - this.lastFinalAt < 4000) {
      return;
    }
    this.lastFinalText = cleaned;
    this.lastFinalAt = now;
    this.transcriptFinal = cleaned;
    this.transcriptPartial = "";
    this.overlayQuestion = cleaned;
    this.notifyOverlay();
    if (this.activeSession?.mode !== "copilot" || !isSubstantiveQuestion(cleaned)) {
      return;
    }
    this.clearPendingQuestion();
    this.pendingQuestion = cleaned;
    this.pendingQuestionTimer = setTimeout(() => {
      this.pendingQuestionTimer = null;
      const question = this.pendingQuestion;
      this.pendingQuestion = "";
      if (question && this.activeSession?.mode === "copilot") {
        void this.ask(question, "copilot");
      }
    }, 550);
  }

  private async runAnswer(
    question: string,
    kind: QaKind,
    buildMessages: (settings: AppSettings) => ReturnType<typeof buildAnswerMessages>,
  ): Promise<{ ok: boolean; error?: string }> {
    this.cancelCurrentAnswer();
    const id = randomUUID();
    const controller = new AbortController();
    this.currentAnswer = { id, question, kind, buffer: "", controller };
    this.overlayQuestion = question;
    this.overlayAnswer = "";
    this.overlayError = undefined;
    this.overlayStreaming = true;
    this.notifyOverlay();

    try {
      const messages = buildMessages(this.store.settings);
      const result = await chatStream(
        this.store.settings.customApi,
        messages,
        {
          signal: controller.signal,
          maxTokens: this.maxTokensFor(kind),
          onDelta: (delta) => {
            if (this.currentAnswer?.id !== id) {
              return;
            }
            this.currentAnswer.buffer += delta;
            this.overlayAnswer = this.currentAnswer.buffer;
            this.notifyOverlay();
          },
        },
      );
      if (this.currentAnswer?.id !== id) {
        return { ok: false, error: "已取消" };
      }
      const answer = (this.currentAnswer.buffer || result).trim();
      if (!answer) {
        throw new Error("模型没有返回内容");
      }
      this.currentAnswer = null;
      this.overlayAnswer = answer;
      this.overlayStreaming = false;
      if (this.activeSession) {
        this.activeSession.entries.push({
          id: randomUUID(),
          question,
          answer,
          createdAt: Date.now(),
          kind,
        });
        this.store.addSession(structuredClone(this.activeSession));
      }
      this.notifyAll();
      return { ok: true };
    } catch (error) {
      if (this.currentAnswer?.id !== id) {
        return { ok: false, error: "已取消" };
      }
      this.currentAnswer = null;
      this.overlayStreaming = false;
      if (controller.signal.aborted) {
        this.notifyOverlay();
        return { ok: false, error: "已取消" };
      }
      const message = error instanceof Error ? error.message : String(error);
      this.overlayError = message;
      this.notifyOverlay();
      this.addToast("error", `AI 请求失败：${message}`);
      return { ok: false, error: message };
    }
  }

  private maxTokensFor(kind: QaKind): number {
    if (kind === "screenshot") {
      return 1800;
    }
    switch (this.store.settings.responseLength) {
      case "short":
        return 450;
      case "long":
        return 1400;
      default:
        return 850;
    }
  }

  private apiConfigIssue(): string | null {
    const config = this.store.settings.customApi;
    if (!config.enabled) {
      return "自定义 API 尚未开启，请到设置页开启";
    }
    const issue = validateCustomApi(config);
    return issue ? `自定义 API 未配置完整：${issue}` : null;
  }

  private cancelCurrentAnswer(): void {
    if (this.currentAnswer) {
      this.currentAnswer.controller.abort();
      this.currentAnswer = null;
    }
    this.overlayStreaming = false;
  }

  private clearPendingQuestion(): void {
    if (this.pendingQuestionTimer) {
      clearTimeout(this.pendingQuestionTimer);
      this.pendingQuestionTimer = null;
    }
    this.pendingQuestion = "";
  }

  private notifyState(): void {
    this.windows.broadcast(IPC.eventState, this.getState());
  }

  private notifyOverlay(): void {
    this.windows.broadcast(IPC.eventOverlayState, this.getOverlayState());
  }

  private notifyAll(): void {
    this.notifyState();
    this.notifyOverlay();
  }

  private addToast(type: ToastMessage["type"], message: string): void {
    const toast: ToastMessage = { id: randomUUID(), type, message };
    const mainWindow = this.windows.mainWindow;
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send(IPC.eventToast, toast);
    }
  }
}
