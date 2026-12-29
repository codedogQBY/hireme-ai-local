import { REQ_GZIP_MIN_BYTES } from "./chunk_zlib.js";
const origins = new Map();
export function originOf(_0x4c4d65) {
  try {
    const _0x5d64f3 =
      typeof _0x4c4d65 === "string"
        ? _0x4c4d65
        : String(_0x4c4d65?.href ?? _0x4c4d65?.url ?? _0x4c4d65);
    const _0x249cee = new URL(_0x5d64f3);
    if (_0x249cee.protocol === "https:" || _0x249cee.protocol === "http:") {
      return _0x249cee.origin;
    } else {
      return "";
    }
  } catch {
    return "";
  }
}
function advertisesGzip(_0x216c3f) {
  if (typeof _0x216c3f !== "string") {
    return false;
  }
  return _0x216c3f
    .split(",")
    .some(
      (_0x53d3a7) => _0x53d3a7.split(";")[0].trim().toLowerCase() === "gzip",
    );
}
export function noteReqEncodings(_0x17ac73, _0x3596d5) {
  try {
    if (!_0x17ac73 || origins.has(_0x17ac73) || !advertisesGzip(_0x3596d5)) {
      return;
    }
    origins.set(_0x17ac73, "gzip");
    console.log(
      "[ReqGzip] " +
        _0x17ac73 +
        " takes gzip request bodies (>= " +
        REQ_GZIP_MIN_BYTES +
        " B)",
    );
  } catch {}
}
export function gzipAllowed(_0x18a0e4) {
  return !!_0x18a0e4 && origins.get(_0x18a0e4) === "gzip";
}
export function refuseGzip(_0x4c694c) {
  if (_0x4c694c) {
    origins.set(_0x4c694c, "refused");
  }
}
export function forgetGzip(_0x21be69) {
  if (origins.get(_0x21be69) === "gzip") {
    origins.delete(_0x21be69);
  }
}
export function isGzipNotUnderstood(_0x2f4be1, _0x1f9026) {
  return (
    (_0x2f4be1 === 400 || _0x2f4be1 === 415 || _0x2f4be1 === 422) &&
    typeof _0x1f9026 !== "string"
  );
}
