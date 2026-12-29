export type ProviderId = "openai" | "deepseek" | "qwen" | "kimi" | "zhipu" | "custom";

export interface CustomApiConfig {
  enabled: boolean;
  provider: ProviderId;
  baseUrl: string;
  apiKey: string;
  model: string;
  disableThinking: boolean;
}

export interface OverlaySettings {
  width: number;
  height: number;
  x?: number;
  y?: number;
  opacity: number;
  fontSize: number;
  showTranscript: boolean;
  clickThrough: boolean;
  autoScroll: boolean;
}

export interface ShortcutSettings {
  toggleOverlay: string;
  answerNow: string;
  screenshot: string;
  toggleClickThrough: string;
  endSession: string;
}

export interface AppSettings {
  resumeText: string;
  jobDescription: string;
  extraContext: string;
  answerStyle: string;
  hotwords: string[];
  responseLength: "short" | "medium" | "long";
  autoTranslateEnglish: boolean;
  audioSource: "system" | "microphone";
  customApi: CustomApiConfig;
  overlay: OverlaySettings;
  shortcuts: ShortcutSettings;
}

export type QaKind = "copilot" | "manual" | "screenshot";

export interface QAPair {
  id: string;
  question: string;
  answer: string;
  createdAt: number;
  kind: QaKind;
}

export type SessionMode = "copilot" | "solver";

export interface SessionRecord {
  id: string;
  title: string;
  mode: SessionMode;
  startedAt: number;
  endedAt: number | null;
  entries: QAPair[];
}

export type AsrStatus =
  | "missing"
  | "downloading"
  | "loading"
  | "ready"
  | "listening"
  | "error";

export interface AsrState {
  status: AsrStatus;
  detail?: string;
  progress?: number;
  modelPath: string;
}

export interface AudioState {
  capturing: boolean;
  source: "system" | "microphone";
  error?: string;
}

export interface PublicState {
  settings: AppSettings;
  sessions: SessionRecord[];
  activeSession: SessionRecord | null;
  asr: AsrState;
  audio: AudioState;
  overlayVisible: boolean;
  platform: NodeJS.Platform;
  version: string;
}

export interface OverlayRuntimeState {
  visible: boolean;
  clickThrough: boolean;
  answer: string;
  streaming: boolean;
  lastQuestion: string;
  transcript: string;
  transcriptPartial: string;
  error?: string;
  mode: SessionMode | null;
  activeSessionId: string | null;
  asr: AsrState;
  audio: AudioState;
  overlay: OverlaySettings;
  sessionsCount: number;
}

export interface ToastMessage {
  id: string;
  type: "info" | "success" | "error";
  message: string;
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<unknown>
    ? T[K]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

export interface HiremeBridge {
  getState(): Promise<PublicState>;
  getOverlayState(): Promise<OverlayRuntimeState>;
  saveSettings(patch: DeepPartial<AppSettings>): Promise<PublicState>;
  startSession(mode: SessionMode): Promise<{ ok: boolean; error?: string }>;
  stopSession(): Promise<PublicState>;
  ask(question: string): Promise<{ ok: boolean; error?: string }>;
  askLatest(): Promise<{ ok: boolean; error?: string }>;
  solveScreenshot(prompt?: string): Promise<{ ok: boolean; error?: string }>;
  cancelAnswer(): Promise<void>;
  testCustomApi(config: CustomApiConfig): Promise<{ ok: boolean; message: string }>;
  expandHotwords(): Promise<{ ok: boolean; terms?: string[]; error?: string }>;
  splitResume(): Promise<{ ok: boolean; text?: string; error?: string }>;
  importResumeFile(): Promise<{ ok: boolean; text?: string; fileName?: string; error?: string }>;
  deleteSession(id: string): Promise<PublicState>;
  clearHistory(): Promise<PublicState>;
  showOverlay(): Promise<void>;
  hideOverlay(): Promise<void>;
  toggleOverlay(): Promise<void>;
  setClickThrough(enabled: boolean): Promise<void>;
  updateOverlaySettings(patch: Partial<OverlaySettings>): Promise<void>;
  testLocalAsr(): Promise<{ ok: boolean; message: string }>;
  downloadAsrModel(): Promise<{ ok: boolean; error?: string }>;
  copyText(text: string): Promise<void>;
  onState(listener: (state: PublicState) => void): () => void;
  onOverlayState(listener: (state: OverlayRuntimeState) => void): () => void;
  onToast(listener: (toast: ToastMessage) => void): () => void;
}

export const PROVIDER_PRESETS: Record<
  ProviderId,
  { label: string; baseUrl: string; model: string }
> = {
  openai: {
    label: "OpenAI",
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
  },
  deepseek: {
    label: "DeepSeek",
    baseUrl: "https://api.deepseek.com/v1",
    model: "deepseek-chat",
  },
  qwen: {
    label: "通义千问（DashScope）",
    baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    model: "qwen-plus",
  },
  kimi: {
    label: "Kimi（月之暗面）",
    baseUrl: "https://api.moonshot.cn/v1",
    model: "moonshot-v1-8k",
  },
  zhipu: {
    label: "智谱（BigModel）",
    baseUrl: "https://open.bigmodel.cn/api/paas/v4",
    model: "glm-4-flash",
  },
  custom: {
    label: "自定义 / 中转站",
    baseUrl: "",
    model: "",
  },
};

export const DEFAULT_SETTINGS: AppSettings = {
  resumeText: "",
  jobDescription: "",
  extraContext: "",
  answerStyle:
    "用口语化的中文回答，像真人面试者一样自然；先给结论，再补充关键细节。",
  hotwords: [],
  responseLength: "medium",
  autoTranslateEnglish: true,
  audioSource: "system",
  customApi: {
    enabled: true,
    provider: "deepseek",
    baseUrl: PROVIDER_PRESETS.deepseek.baseUrl,
    apiKey: "",
    model: PROVIDER_PRESETS.deepseek.model,
    disableThinking: true,
  },
  overlay: {
    width: 760,
    height: 460,
    opacity: 0.94,
    fontSize: 15,
    showTranscript: true,
    clickThrough: false,
    autoScroll: true,
  },
  shortcuts: {
    toggleOverlay: "CommandOrControl+Shift+H",
    answerNow: "CommandOrControl+Return",
    screenshot: "CommandOrControl+Shift+C",
    toggleClickThrough: "CommandOrControl+Shift+Y",
    endSession: "CommandOrControl+Shift+Q",
  },
};

export const ASR_MODEL_ID = "x-asr-480ms-zh-en-int8-20260605";

export const ASR_MODEL_URLS = [
  `https://jidaxia.ai/releases/local-asr-${ASR_MODEL_ID}.zip`,
  `https://interviewasssistant.com/releases/local-asr-${ASR_MODEL_ID}.zip`,
];
