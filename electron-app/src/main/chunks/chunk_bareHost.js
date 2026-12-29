import { mode } from "./chunk_tls.js";
import { ALWAYS_VERIFY, siteMode } from "./chunk_ALWAYS_VERIFY.js";
import { tlsRejectCode } from "./chunk_TLS_VERIFY_CODES.js";
import { recheckNow } from "./chunk_RECHECK_MIN_MS.js";
export function bareHost(_0x17a61b) {
  return _0x17a61b.replace(/^\[|\]$/g, "");
}
export function parseUrl(_0x1edace) {
  try {
    return new URL(_0x1edace);
  } catch {
    return null;
  }
}
export function healthProbeErrOf(_0x332660) {
  const _0x28c4df = typeof _0x332660?.code === "string" ? _0x332660.code : "";
  if (
    _0x28c4df === "ENOTFOUND" ||
    _0x28c4df === "EAI_AGAIN" ||
    _0x28c4df === "EAI_FAIL" ||
    _0x28c4df === "EAI_NODATA"
  ) {
    return "dns";
  }
  if (
    tlsRejectCode(_0x332660) ||
    /^ERR_(SSL|TLS)_/.test(_0x28c4df) ||
    /secure TLS connection/i.test(String(_0x332660?.message || ""))
  ) {
    return "tls";
  }
  if (
    /^E(CONNREFUSED|CONNRESET|CONNABORTED|HOSTUNREACH|NETUNREACH|NETDOWN|TIMEDOUT|PIPE)$/.test(
      _0x28c4df,
    )
  ) {
    return "network";
  }
  return "other";
}
let reporter = null;
const reportedSites = new Set();
export function setTlsRejectReporter(_0x38877e) {
  reporter = _0x38877e;
}
export function reportTlsReject(_0x2e36b3, _0x55337e, _0x47612f = mode) {
  try {
    const _0x25d57b = tlsRejectCode(_0x55337e);
    if (!_0x25d57b) {
      return;
    }
    if (
      _0x47612f === "strict" &&
      mode === "strict" &&
      !ALWAYS_VERIFY.has(_0x2e36b3)
    ) {
      recheckNow();
    }
    const _0x3617d3 = siteMode(_0x2e36b3, _0x47612f);
    if (reportedSites.has(_0x2e36b3)) {
      return;
    }
    console.warn(
      "[ProxyTls] " +
        _0x2e36b3 +
        ": certificate rejected (" +
        _0x25d57b +
        ", " +
        _0x3617d3 +
        ")",
    );
    if (
      reporter &&
      reporter({
        site: _0x2e36b3,
        code: _0x25d57b,
        mode: _0x3617d3,
      })
    ) {
      reportedSites.add(_0x2e36b3);
    }
  } catch {}
}
