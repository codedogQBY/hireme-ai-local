import { BELOW_LOW } from "./chunk_BELOW_LOW.js";
const OPENAI_REASONING_MODEL_RE = /gpt-?[56]|(?:^|[^a-z0-9])o[1-9]/i;
export function noThinkEffort(_0x13bcee, _0x3575da) {
  if (_0x3575da.has("reasoning_effort")) {
    return undefined;
  }
  if (_0x3575da.has(BELOW_LOW)) {
    return "low";
  }
  if (/gpt-?5\.[1-9]/i.test(_0x13bcee)) {
    return "none";
  }
  if (/gpt-?5/i.test(_0x13bcee) || !OPENAI_REASONING_MODEL_RE.test(_0x13bcee)) {
    return "minimal";
  }
  return "low";
}
export function noThinkParams(_0x5050b1, _0x3437d8) {
  if (OPENAI_REASONING_MODEL_RE.test(_0x5050b1)) {
    const _0x258271 = noThinkEffort(_0x5050b1, _0x3437d8);
    if (_0x258271) {
      return {
        reasoning_effort: _0x258271,
      };
    } else {
      return {};
    }
  }
  const _0x173659 = {
    enable_thinking: false,
    thinking: {
      type: "disabled",
    },
  };
  for (const _0x54d2f4 of Object.keys(_0x173659)) {
    if (_0x3437d8.has(_0x54d2f4)) {
      delete _0x173659[_0x54d2f4];
    }
  }
  return _0x173659;
}
