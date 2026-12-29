import { tlsRejectCode } from "./chunk_TLS_VERIFY_CODES.js";
function layersOf(_0xb30fbd) {
  const _0x35aa1b = [];
  let _0x3786d9 = _0xb30fbd;
  while (
    _0x35aa1b.length < 4 &&
    _0x3786d9 &&
    typeof _0x3786d9 === "object" &&
    !_0x35aa1b.includes(_0x3786d9)
  ) {
    _0x35aa1b.push(_0x3786d9);
    _0x3786d9 = _0x3786d9.cause;
  }
  return _0x35aa1b;
}
const str = (_0x3711d4) => {
  if (typeof _0x3711d4 === "string") {
    return _0x3711d4;
  }
  return "";
};
export function outcomeOfError(_0x1ff4e1) {
  try {
    let _0x50b2e0 = _0x1ff4e1;
    for (
      let _0x105c9b = 0;
      _0x105c9b < 3 && _0x50b2e0 && typeof _0x50b2e0 === "object";
      _0x105c9b++
    ) {
      if (
        _0x50b2e0.name === "StreamStallError" ||
        _0x50b2e0.streamStall === true
      ) {
        return "stalled";
      }
      if (_0x50b2e0.name === "EmptyAnswerError") {
        return "empty";
      }
      _0x50b2e0 = _0x50b2e0.cause;
    }
  } catch {}
  return "error";
}
export function httpStatusOf(_0x504433) {
  try {
    for (const _0x29c570 of layersOf(_0x504433)) {
      const _0x22355a =
        typeof _0x29c570.status === "number"
          ? _0x29c570.status
          : _0x29c570.statusCode;
      if (
        typeof _0x22355a === "number" &&
        Number.isInteger(_0x22355a) &&
        _0x22355a >= 100 &&
        _0x22355a <= 599
      ) {
        return _0x22355a;
      }
    }
  } catch {}
  return 0;
}
const NETWORK_CODE_RE =
  /^(ENOTFOUND|EAI_AGAIN|EAI_FAIL|EAI_NONAME|EAI_NODATA|ECONNREFUSED|ECONNRESET|ECONNABORTED|EHOSTUNREACH|EHOSTDOWN|ENETUNREACH|ENETDOWN|ENETRESET|EPIPE|ETIMEDOUT|EADDRNOTAVAIL|ERR_STREAM_PREMATURE_CLOSE|ERR_SOCKET_[A-Z_]+|UND_ERR_SOCKET|UND_ERR_CLOSED|UND_ERR_CONNECT_TIMEOUT)$/;
const RESET_CODE_RE = /^(ECONNRESET|ECONNABORTED|ENETRESET|EPIPE)$/;
const TIMEOUT_CODE_RE =
  /^(UND_ERR_HEADERS_TIMEOUT|UND_ERR_BODY_TIMEOUT|ERR_HTTP_REQUEST_TIMEOUT)$/;
const TIMEOUT_NAMES = new Set(["TimeoutError", "AbortError"]);
export function errorKindOf(_0x2b7cf7, _0xd7dc91) {
  try {
    if (_0xd7dc91 === true) {
      return "in_stream";
    }
    const _0x72d130 = httpStatusOf(_0x2b7cf7);
    if (_0x72d130) {
      if (_0x72d130 === 401) {
        return "http401";
      }
      if (_0x72d130 === 403) {
        return "http403";
      }
      if (_0x72d130 === 408) {
        return "http408";
      }
      if (_0x72d130 === 429) {
        return "http429";
      }
      if (_0x72d130 >= 400 && _0x72d130 < 500) {
        return "http4xx";
      }
      if (_0x72d130 >= 500) {
        return "http5xx";
      }
      return "other";
    }
    const _0x347671 = layersOf(_0x2b7cf7);
    const _0x51b392 = _0x347671.map((_0x18ac54) => str(_0x18ac54.code));
    const _0x164912 = _0x347671.map((_0x496d20) => str(_0x496d20.message));
    if (
      tlsRejectCode(_0x2b7cf7) ||
      _0x51b392.some(
        (_0x3407a9) =>
          _0x3407a9 === "EPROTO" || /^ERR_(SSL|TLS)_/.test(_0x3407a9),
      ) ||
      _0x164912.some((_0x2142bc) =>
        /certificate|before secure TLS connection/i.test(_0x2142bc),
      )
    ) {
      return "tls";
    }
    if (
      _0x347671.some(
        (_0x42eae8) =>
          TIMEOUT_NAMES.has(str(_0x42eae8.name)) ||
          _0x42eae8.type === "request-timeout" ||
          _0x42eae8.type === "body-timeout",
      ) ||
      _0x51b392.some((_0xae8d76) => TIMEOUT_CODE_RE.test(_0xae8d76)) ||
      _0x164912.some((_0x3c9c4a) =>
        /timed out|request was aborted/i.test(_0x3c9c4a),
      )
    ) {
      return "timeout_first_byte";
    }
    if (
      _0x51b392.some((_0xc3bb30) => NETWORK_CODE_RE.test(_0xc3bb30)) ||
      _0x347671.some(
        (_0x3abf73) =>
          _0x3abf73.name === "FetchError" || _0x3abf73.type === "system",
      ) ||
      _0x164912.some((_0x4b6743) =>
        /net::ERR_|socket hang up|fetch failed|premature close|connection error|network/i.test(
          _0x4b6743,
        ),
      )
    ) {
      return "network";
    }
  } catch {}
  return "other";
}
function isConnectionReset(_0xb30062) {
  try {
    return layersOf(_0xb30062).some((_0x4b6c40) =>
      RESET_CODE_RE.test(str(_0x4b6c40.code)),
    );
  } catch {}
  return false;
}
export const ALLOWED_HOST_SUFFIX = ".interviewasssistant.com";
export function primaryDeadKind(_0x3465b3, _0x708c06) {
  if (typeof _0x708c06 === "number") {
    if (_0x708c06 >= 500) {
      return "http5xx";
    } else if (_0x708c06 >= 400) {
      return "http4xx";
    } else {
      return "other";
    }
  }
  if (outcomeOfError(_0x3465b3) === "stalled") {
    return "timeout";
  }
  const _0x50a822 = errorKindOf(_0x3465b3, false);
  if (_0x50a822 === "network") {
    if (isConnectionReset(_0x3465b3)) {
      return "reset";
    } else {
      return "network";
    }
  }
  if (_0x50a822 === "tls") {
    return "tls";
  }
  if (_0x50a822 === "timeout_first_byte") {
    return "timeout";
  } else {
    return "other";
  }
}
