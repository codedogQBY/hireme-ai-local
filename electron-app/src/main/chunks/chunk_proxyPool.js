export const proxyPool = new Map();
const DEAD_SOCKET_CODES = new Set(["ECONNRESET", "EPIPE"]);
export function errorCode(_0x27b3be) {
  let _0x299735 = _0x27b3be;
  for (
    let _0x287b7d = 0;
    _0x287b7d < 3 && _0x299735 && typeof _0x299735 === "object";
    _0x287b7d++
  ) {
    if (typeof _0x299735.code === "string" && _0x299735.code) {
      return _0x299735.code;
    }
    _0x299735 = _0x299735.cause;
  }
  return "";
}
export function isDeadReusedSocket(_0x430ff5, _0x3fae56, _0x21833b) {
  if (!_0x3fae56) {
    return false;
  }
  if (_0x21833b?.signal?.aborted) {
    return false;
  }
  if (_0x430ff5?.name === "AbortError") {
    return false;
  }
  return DEAD_SOCKET_CODES.has(errorCode(_0x430ff5));
}
export function mayReplay(_0x878e88, _0x3079dd) {
  const _0xe9e735 = String(
    _0x3079dd?.method ??
      (_0x878e88 && typeof _0x878e88 === "object"
        ? _0x878e88.method
        : undefined) ??
      "GET",
  ).toUpperCase();
  return (
    (_0xe9e735 === "GET" || _0xe9e735 === "HEAD") && _0x3079dd?.body == null
  );
}
