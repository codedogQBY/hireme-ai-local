import {
  CTX_MIN_CHARS_HEADER,
  parseCtxMinChars,
} from "./chunk_CTX_MIN_CHARS_FLOOR.js";
const CTX_PROXY_MIN_CHARS_DEFAULT = 20000;
let announced = null;
function noteCtxMinChars(_0x5c2783) {
  const _0x3b1a09 = parseCtxMinChars(_0x5c2783);
  if (_0x3b1a09 === null || _0x3b1a09 === announced) {
    return;
  }
  announced = _0x3b1a09;
  console.log(
    "[CtxCache] the proxy stores system texts longer than " +
      _0x3b1a09 +
      " characters (" +
      CTX_MIN_CHARS_HEADER +
      ")",
  );
}
export function noteCtxMinCharsOf(_0xa6d276) {
  try {
    const _0x5ee33c = _0xa6d276?.headers;
    if (_0x5ee33c && typeof _0x5ee33c.get === "function") {
      noteCtxMinChars(_0x5ee33c.get(CTX_MIN_CHARS_HEADER));
    }
  } catch {}
}
export function proxyCtxMinChars() {
  return announced ?? CTX_PROXY_MIN_CHARS_DEFAULT;
}
export function isLongCtxText(_0x4cad5e) {
  return _0x4cad5e > CTX_PROXY_MIN_CHARS_DEFAULT;
}
