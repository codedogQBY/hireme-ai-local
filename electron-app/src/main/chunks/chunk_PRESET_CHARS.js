import { CUSTOM_CHARS_STEP } from "./chunk_CUSTOM_CHARS_STEP.js";
const PRESET_CHARS = {
  short: 100,
  medium: 200,
  long: 400,
};
const CUSTOM_CHARS_MIN = 50;
const CUSTOM_CHARS_MAX = 400;
function isResponseLength(_0xa061a7) {
  return (
    _0xa061a7 === "short" || _0xa061a7 === "medium" || _0xa061a7 === "long"
  );
}
function clampCustomChars(_0x36cf19) {
  const _0x52a57a =
    typeof _0x36cf19 === "number"
      ? _0x36cf19
      : typeof _0x36cf19 === "string" && /^\s*\d{1,6}\s*$/.test(_0x36cf19)
        ? Number(_0x36cf19)
        : NaN;
  if (!Number.isFinite(_0x52a57a)) {
    return null;
  }
  const _0x2123b0 =
    Math.round(_0x52a57a / CUSTOM_CHARS_STEP) * CUSTOM_CHARS_STEP;
  return Math.min(CUSTOM_CHARS_MAX, Math.max(CUSTOM_CHARS_MIN, _0x2123b0));
}
function presetForChars(_0x13a7ba) {
  if (_0x13a7ba <= PRESET_CHARS.short) {
    return "short";
  } else if (_0x13a7ba <= PRESET_CHARS.medium) {
    return "medium";
  } else {
    return "long";
  }
}
export function answerLengthOf(_0x5df016, _0x5d41db) {
  const _0x1d18bc =
    _0x5d41db === undefined || _0x5d41db === null
      ? null
      : clampCustomChars(_0x5d41db);
  if (_0x1d18bc === null) {
    return {
      preset: isResponseLength(_0x5df016) ? _0x5df016 : "medium",
    };
  }
  const _0x1602b0 = presetForChars(_0x1d18bc);
  if (_0x1d18bc === PRESET_CHARS[_0x1602b0]) {
    return {
      preset: _0x1602b0,
    };
  } else {
    return {
      preset: _0x1602b0,
      chars: _0x1d18bc,
    };
  }
}
