export const ALWAYS_VERIFY = new Set(["asr_correct"]);
export function siteMode(_0x1bd517, _0x2db61e) {
  if (ALWAYS_VERIFY.has(_0x1bd517)) {
    return "strict";
  } else {
    return _0x2db61e;
  }
}
