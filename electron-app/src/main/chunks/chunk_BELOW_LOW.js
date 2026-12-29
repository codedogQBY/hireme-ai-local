export const BELOW_LOW = "reasoning_effort below low";
const THINKING_PARAM_RE =
  /['"`]thinking['"`\\]|(?:^|[^a-z_])thinking\.[a-z_]|arguments? supplied:\s*(?:[a-z0-9_.]+,\s*)*thinking(?:$|[^a-z0-9_.])/;
const REASONING_EFFORT_RE = /(?:^|[^a-z_])reasoning[ ._-]effort(?:$|[^a-z_])/;
export function rejectedNoThinkParam(_0x4e69d5, _0x59147a) {
  const _0x130eb5 = _0x4e69d5;
  if (!_0x130eb5 || _0x130eb5.status !== 400) {
    return null;
  }
  const _0x3e52bc = String(
    _0x130eb5.message || _0x130eb5.error?.message || "",
  ).toLowerCase();
  if (
    "enable_thinking" in _0x59147a &&
    /(?:^|[^a-z_])enable_thinking(?:$|[^a-z_])/.test(_0x3e52bc)
  ) {
    return "enable_thinking";
  }
  if ("reasoning_effort" in _0x59147a && REASONING_EFFORT_RE.test(_0x3e52bc)) {
    return "reasoning_effort";
  }
  if ("thinking" in _0x59147a && THINKING_PARAM_RE.test(_0x3e52bc)) {
    return "thinking";
  }
  return null;
}
export function refuseNoThinkParam(_0x256bf6, _0x259536, _0x536dc6) {
  _0x536dc6.add(
    _0x259536 === "reasoning_effort" && _0x256bf6.reasoning_effort !== "low"
      ? BELOW_LOW
      : _0x259536,
  );
}
