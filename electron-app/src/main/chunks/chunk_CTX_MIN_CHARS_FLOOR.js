const CTX_MIN_CHARS_FLOOR = 5000;
export const CTX_MIN_CHARS_HEADER = "X-Ctx-Min-Chars";
export function parseCtxMinChars(_0x2c806d) {
  if (typeof _0x2c806d !== "string" || !/^\s*\d{1,12}\s*$/.test(_0x2c806d)) {
    return null;
  }
  const _0xf37f8c = Number(_0x2c806d.trim());
  if (Number.isSafeInteger(_0xf37f8c) && _0xf37f8c >= CTX_MIN_CHARS_FLOOR) {
    return _0xf37f8c;
  } else {
    return null;
  }
}
