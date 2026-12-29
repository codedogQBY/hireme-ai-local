import { normalizeAiPrimaryUrl } from "./chunk_OpenAI.js";
const PROBE_MAX_CANDIDATES = 3;
const COMPATIBLE_SUFFIX = "/compatible-mode/v1";
export function parseAiPrimaryCandidates(_0x41986f) {
  if (!Array.isArray(_0x41986f)) {
    return [];
  }
  const _0x21baf9 = [];
  for (const _0x42f579 of _0x41986f.slice(0, 16)) {
    const _0x1f6499 = normalizeAiPrimaryUrl(_0x42f579);
    if (
      !_0x1f6499 ||
      !_0x1f6499.endsWith(COMPATIBLE_SUFFIX) ||
      _0x21baf9.includes(_0x1f6499)
    ) {
      continue;
    }
    _0x21baf9.push(_0x1f6499);
    if (_0x21baf9.length >= PROBE_MAX_CANDIDATES) {
      break;
    }
  }
  return _0x21baf9;
}
