import type { CustomApiConfig } from "../../shared/types";
import type { ChatMessage } from "./types";

export class AiRequestError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "AiRequestError";
    this.status = status;
  }
}

const OPENAI_REASONING_MODEL = /gpt-?[56]|(?:^|[^a-z0-9])o[1-9]/i;

export function validateCustomApi(config: CustomApiConfig): string | null {
  if (!config.baseUrl.trim()) {
    return "请填写 API Base URL";
  }
  try {
    endpointOf(config);
  } catch {
    return "API 地址无效，应形如 https://example.com/v1";
  }
  if (!config.apiKey.trim()) {
    return "请填写 API Key";
  }
  if (!config.model.trim()) {
    return "请填写模型名称";
  }
  return null;
}

export function endpointOf(config: CustomApiConfig): string {
  const raw = config.baseUrl.trim().replace(/\/+$/, "");
  if (!raw) {
    throw new Error("missing baseUrl");
  }
  const url = new URL(raw);
  if (url.pathname.endsWith("/chat/completions")) {
    return url.toString();
  }
  const path = url.pathname.replace(/\/+$/, "");
  url.pathname = path === "" ? "/v1/chat/completions" : `${path}/chat/completions`;
  url.search = "";
  url.hash = "";
  return url.toString();
}

function noThinkParams(model: string): Record<string, unknown> {
  if (OPENAI_REASONING_MODEL.test(model)) {
    const effort = /gpt-?5\.[1-9]/i.test(model)
      ? "none"
      : /gpt-?5/i.test(model)
        ? "minimal"
        : "low";
    return { reasoning_effort: effort };
  }
  return {
    enable_thinking: false,
    thinking: { type: "disabled" },
  };
}

function contentText(content: unknown): string {
  if (typeof content === "string") {
    return content;
  }
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === "string") {
          return part;
        }
        if (part && typeof part === "object" && "text" in part) {
          return String((part as { text?: unknown }).text ?? "");
        }
        return "";
      })
      .join("");
  }
  return "";
}

async function errorMessageFromResponse(response: Response): Promise<string> {
  const text = await response.text().catch(() => "");
  try {
    const parsed = JSON.parse(text) as {
      error?: { message?: string } | string;
      message?: string;
      detail?: string;
    };
    if (typeof parsed.error === "string") {
      return parsed.error;
    }
    if (parsed.error?.message) {
      return parsed.error.message;
    }
    if (parsed.message) {
      return parsed.message;
    }
    if (parsed.detail) {
      return parsed.detail;
    }
  } catch {
    // 不是 JSON 时直接使用文本
  }
  return text.replace(/\s+/g, " ").trim().slice(0, 400);
}

const RETRYABLE_FIELD_RULES: Array<{ pattern: RegExp; remove: string[]; rename?: [string, string] }> = [
  { pattern: /temperature/i, remove: ["temperature"] },
  { pattern: /max_tokens/i, remove: ["max_tokens"], rename: ["max_tokens", "max_completion_tokens"] },
  { pattern: /max_completion_tokens/i, remove: ["max_completion_tokens"], rename: ["max_completion_tokens", "max_tokens"] },
  { pattern: /enable_thinking/i, remove: ["enable_thinking"] },
  { pattern: /thinking/i, remove: ["thinking"] },
  { pattern: /reasoning_effort/i, remove: ["reasoning_effort"] },
  { pattern: /stream_options/i, remove: ["stream_options"] },
];

interface RequestOptions {
  stream: boolean;
  onDelta?: (delta: string) => void;
  signal?: AbortSignal;
  maxTokens?: number;
  temperature?: number;
}

function buildBody(
  config: CustomApiConfig,
  messages: ChatMessage[],
  options: RequestOptions,
): Record<string, unknown> {
  const body: Record<string, unknown> = {
    model: config.model.trim(),
    messages,
    stream: options.stream,
  };
  if (options.stream) {
    body.stream_options = { include_usage: true };
  }
  body.temperature = options.temperature ?? 0.35;
  body.max_tokens = options.maxTokens ?? (options.stream ? 1000 : 800);
  if (config.disableThinking) {
    Object.assign(body, noThinkParams(config.model.trim()));
  }
  return body;
}

async function sendWithFallback(
  config: CustomApiConfig,
  messages: ChatMessage[],
  options: RequestOptions,
): Promise<Response> {
  const body = buildBody(config, messages, options);
  for (let attempt = 0; attempt < 6; attempt++) {
    const response = await fetch(endpointOf(config), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: options.stream ? "text/event-stream" : "application/json",
        Authorization: `Bearer ${config.apiKey.trim()}`,
      },
      body: JSON.stringify(body),
      signal: options.signal,
    });
    if (response.ok) {
      return response;
    }
    const message = await errorMessageFromResponse(response);
    if (response.status === 400 || response.status === 422) {
      let changed = false;
      for (const rule of RETRYABLE_FIELD_RULES) {
        if (!rule.pattern.test(message)) {
          continue;
        }
        if (rule.rename && rule.rename[0] in body) {
          const [from, to] = rule.rename;
          body[to] = body[from];
          delete body[from];
          changed = true;
        }
        for (const key of rule.remove) {
          if (key in body) {
            delete body[key];
            changed = true;
          }
        }
      }
      if (changed) {
        continue;
      }
    }
    throw new AiRequestError(message || `HTTP ${response.status}`, response.status);
  }
  throw new AiRequestError("API 参数多次被拒绝，请检查模型与接口兼容性");
}

async function consumeSse(
  response: Response,
  onDelta: (delta: string) => void,
): Promise<string> {
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const json = (await response.json()) as Record<string, unknown>;
    const text = extractCompletionText(json);
    if (text) {
      onDelta(text);
    }
    return text;
  }
  if (!response.body) {
    return "";
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let fullText = "";

  const handleLine = (line: string): void => {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) {
      return;
    }
    const payload = trimmed.slice(5).trim();
    if (!payload || payload === "[DONE]") {
      return;
    }
    try {
      const json = JSON.parse(payload) as Record<string, unknown>;
      const delta = extractDeltaText(json);
      if (delta) {
        fullText += delta;
        onDelta(delta);
      }
    } catch {
      // 个别服务会输出注释或心跳行，忽略不可解析的行
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      handleLine(line);
    }
  }
  buffer += decoder.decode();
  if (buffer) {
    for (const line of buffer.split(/\r?\n/)) {
      handleLine(line);
    }
  }
  return fullText;
}

function extractDeltaText(json: Record<string, unknown>): string {
  const choices = json.choices;
  if (!Array.isArray(choices) || choices.length === 0) {
    return "";
  }
  const choice = choices[0] as Record<string, unknown>;
  const delta = choice.delta as Record<string, unknown> | undefined;
  if (delta) {
    return contentText(delta.content);
  }
  if (choice.message && typeof choice.message === "object") {
    return contentText((choice.message as { content?: unknown }).content);
  }
  return typeof choice.text === "string" ? choice.text : "";
}

function extractCompletionText(json: Record<string, unknown>): string {
  const choices = json.choices;
  if (!Array.isArray(choices) || choices.length === 0) {
    return "";
  }
  const choice = choices[0] as Record<string, unknown>;
  if (choice.message && typeof choice.message === "object") {
    return contentText((choice.message as { content?: unknown }).content);
  }
  if (choice.delta && typeof choice.delta === "object") {
    return contentText((choice.delta as { content?: unknown }).content);
  }
  return typeof choice.text === "string" ? choice.text : "";
}

export async function chatStream(
  config: CustomApiConfig,
  messages: ChatMessage[],
  options: { signal?: AbortSignal; onDelta: (delta: string) => void; maxTokens?: number; temperature?: number },
): Promise<string> {
  const response = await sendWithFallback(config, messages, {
    stream: true,
    onDelta: options.onDelta,
    signal: options.signal,
    maxTokens: options.maxTokens,
    temperature: options.temperature,
  });
  return consumeSse(response, options.onDelta);
}

export async function chatOnce(
  config: CustomApiConfig,
  messages: ChatMessage[],
  options: { signal?: AbortSignal; maxTokens?: number; temperature?: number } = {},
): Promise<string> {
  const response = await sendWithFallback(config, messages, {
    stream: false,
    signal: options.signal,
    maxTokens: options.maxTokens,
    temperature: options.temperature,
  });
  const json = (await response.json()) as Record<string, unknown>;
  return extractCompletionText(json);
}

export async function testConnection(config: CustomApiConfig): Promise<{ ok: boolean; message: string }> {
  const issue = validateCustomApi(config);
  if (issue) {
    return { ok: false, message: issue };
  }
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    const text = await chatOnce(
      config,
      [{ role: "user", content: "ping" }],
      { signal: controller.signal, maxTokens: 8, temperature: 0 },
    );
    clearTimeout(timeout);
    return {
      ok: true,
      message: text.trim() ? `连接成功，模型已返回响应（${text.trim().slice(0, 24)}）` : "连接成功",
    };
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return { ok: false, message: "连接超时，请检查网络或接口地址" };
    }
    return {
      ok: false,
      message: error instanceof Error ? error.message : String(error),
    };
  }
}
