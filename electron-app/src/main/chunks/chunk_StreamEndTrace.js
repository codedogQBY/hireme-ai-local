import { customApiFailureLine } from "./chunk_OWN_AI_ZH.js";
export class StreamEndTrace {
  events = 0;
  reasoning = false;
  finishReason = null;
  completionTokens = null;
  reasoningTokens = null;
  see(_0x34af93) {
    try {
      this.events++;
      const _0x12aeb9 = _0x34af93;
      const _0x50194a = Array.isArray(_0x12aeb9?.choices)
        ? _0x12aeb9.choices[0]
        : undefined;
      const _0x46f7a6 = _0x50194a?.delta;
      if (
        _0x46f7a6 &&
        ((typeof _0x46f7a6.reasoning_content === "string" &&
          _0x46f7a6.reasoning_content) ||
          (typeof _0x46f7a6.reasoning === "string" && _0x46f7a6.reasoning))
      ) {
        this.reasoning = true;
      }
      if (
        typeof _0x50194a?.finish_reason === "string" &&
        _0x50194a.finish_reason
      ) {
        this.finishReason = _0x50194a.finish_reason;
      }
      const _0x28c067 = _0x12aeb9?.usage;
      if (_0x28c067 && typeof _0x28c067 === "object") {
        if (typeof _0x28c067.completion_tokens === "number") {
          this.completionTokens = _0x28c067.completion_tokens;
        }
        const _0x1706d1 = _0x28c067.completion_tokens_details;
        if (_0x1706d1 && typeof _0x1706d1.reasoning_tokens === "number") {
          this.reasoningTokens = _0x1706d1.reasoning_tokens;
        }
      }
    } catch {}
  }
}
function emptyKindOf(_0x42d4a0) {
  if (_0x42d4a0.events === 0) {
    return "no_events";
  }
  if (_0x42d4a0.finishReason === "content_filter") {
    return "content_filter";
  }
  if (
    _0x42d4a0.finishReason === "insufficient_system_resource" ||
    _0x42d4a0.finishReason === "aborted"
  ) {
    return "provider_busy";
  }
  const _0x3ffa7b = _0x42d4a0.reasoning || (_0x42d4a0.reasoningTokens ?? 0) > 0;
  if (
    (_0x3ffa7b && _0x42d4a0.finishReason !== "stop") ||
    _0x42d4a0.finishReason === "length"
  ) {
    return "reasoning_only";
  }
  return "no_content";
}
export class EmptyAnswerError extends Error {
  kind;
  noThink;
  finishReason;
  events;
  completionTokens;
  reasoningTokens;
  constructor(_0x354fce, _0x14a029 = false) {
    const _0x31eafe = emptyKindOf(_0x354fce);
    super("empty answer: " + _0x31eafe);
    this.name = "EmptyAnswerError";
    this.kind = _0x31eafe;
    this.noThink = _0x14a029;
    this.finishReason = _0x354fce.finishReason;
    this.events = _0x354fce.events;
    this.completionTokens = _0x354fce.completionTokens;
    this.reasoningTokens = _0x354fce.reasoningTokens;
  }
  get detail() {
    const _0x1381eb =
      this.completionTokens === null
        ? ""
        : ", " +
          this.completionTokens +
          " completion tokens" +
          (this.reasoningTokens === null
            ? ""
            : " (" + this.reasoningTokens + " reasoning)");
    return (
      this.kind +
      ": " +
      this.events +
      " chunks, finish " +
      (this.finishReason ?? "none") +
      _0x1381eb +
      (this.noThink ? ", noThink on" : "")
    );
  }
}
export function customApiFailure(_0x4093dd, _0x24f723) {
  return Object.assign(
    new Error(
      "自定义 API 出错:" + customApiFailureLine(_0x4093dd, _0x24f723, "zh"),
    ),
    {
      name: "CustomApiError",
      customApi: true,
      cause: _0x4093dd,
    },
  );
}
