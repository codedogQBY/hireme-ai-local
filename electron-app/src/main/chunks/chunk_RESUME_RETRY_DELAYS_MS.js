export const RESUME_RETRY_DELAYS_MS = [10000, 15000];
export const LAUNCH_DIRECT_AFTER_MS = 1500;
export const PROXY_LOOKUP_MS = 1000;
const LOCAL_CHROMIUM = new Set([
  "NETWORK_CHANGED",
  "INTERNET_DISCONNECTED",
  "NETWORK_IO_SUSPENDED",
  "NETWORK_ACCESS_DENIED",
]);
const LOCAL_NODE = new Set(["ENETDOWN"]);
function messageOf(_0x11f71f) {
  const _0x2bbf8b = _0x11f71f?.message;
  if (typeof _0x2bbf8b === "string") {
    return _0x2bbf8b;
  } else if (typeof _0x11f71f === "string") {
    return _0x11f71f;
  } else {
    return "";
  }
}
export function describeNetError(_0x5541a4) {
  const _0x353445 = [_0x5541a4, _0x5541a4?.cause].filter(
    (_0xe26025) => _0xe26025 !== undefined && _0xe26025 !== null,
  );
  for (const _0x178a5f of _0x353445) {
    const _0x32fca1 = _0x178a5f;
    if (
      typeof _0x32fca1.status === "number" ||
      typeof _0x32fca1.statusCode === "number"
    ) {
      return {
        cls: "not-network",
        code:
          "HTTP_" +
          (typeof _0x32fca1.status === "number"
            ? _0x32fca1.status
            : _0x32fca1.statusCode),
      };
    }
  }
  for (const _0x5e28f2 of _0x353445) {
    const _0x1b05d0 = /net::ERR_([A-Z0-9_]+)/.exec(messageOf(_0x5e28f2));
    if (_0x1b05d0) {
      return {
        cls: LOCAL_CHROMIUM.has(_0x1b05d0[1]) ? "local" : "network",
        code: "ERR_" + _0x1b05d0[1],
      };
    }
  }
  for (const _0x2ab55c of _0x353445) {
    const _0xe27f52 = _0x2ab55c.code;
    if (typeof _0xe27f52 === "string" && _0xe27f52) {
      return {
        cls: LOCAL_NODE.has(_0xe27f52) ? "local" : "network",
        code: _0xe27f52,
      };
    }
  }
  const _0xe5c5c5 = _0x5541a4?.name;
  if (_0xe5c5c5 === "AbortError" || _0xe5c5c5 === "TimeoutError") {
    return {
      cls: "called-off",
      code: _0xe5c5c5,
    };
  }
  return {
    cls: "network",
    code: "unknown",
  };
}
