const PROBE_ERR_KINDS = ["timeout", "tls", "dns", "network", "http", "other"];
const PROBE_RESULTS = ["switched", "stay", "none", "dead", "changed"];
export function probeStatsOf(_0x85a883) {
  const _0x5b45a9 = (_0x17bbca) => {
    if (
      typeof _0x17bbca === "string" &&
      /^[a-z0-9.-]{1,80}$/i.test(_0x17bbca)
    ) {
      return _0x17bbca;
    }
    return null;
  };
  const _0x1d447b = (_0x4725fd) => {
    if (
      typeof _0x4725fd === "number" &&
      Number.isFinite(_0x4725fd) &&
      _0x4725fd >= 0
    ) {
      return Math.min(Math.round(_0x4725fd), 600000);
    }
    return null;
  };
  const _0x359ec9 = (_0x5867df) => {
    if (PROBE_ERR_KINDS.includes(_0x5867df)) {
      return _0x5867df;
    }
    return null;
  };
  if (
    !_0x85a883 ||
    typeof _0x85a883 !== "object" ||
    !Array.isArray(_0x85a883.candidates)
  ) {
    return null;
  }
  const _0xac30bf = _0x5b45a9(_0x85a883.from);
  const _0x50ef83 = _0x5b45a9(_0x85a883.chosen);
  const _0x599b9e = PROBE_RESULTS.includes(_0x85a883.result)
    ? _0x85a883.result
    : null;
  if (!_0xac30bf || !_0x50ef83 || !_0x599b9e) {
    return null;
  }
  const _0x2af660 = [];
  for (const _0x49174a of _0x85a883.candidates.slice(0, 4)) {
    const _0x4b257c = _0x5b45a9(_0x49174a?.host);
    if (!_0x4b257c) {
      continue;
    }
    const _0x497a43 = _0x1d447b(_0x49174a.ms);
    const _0x20646a = _0x359ec9(_0x49174a.err);
    if (_0x497a43 !== null) {
      _0x2af660.push({
        host: _0x4b257c,
        ms: _0x497a43,
      });
    } else if (_0x20646a) {
      _0x2af660.push({
        host: _0x4b257c,
        err: _0x20646a,
      });
    }
  }
  const _0x1164d5 = _0x1d447b(_0x85a883.sz_ms);
  const _0x13b488 = _0x359ec9(_0x85a883.sz_err);
  return {
    from: _0xac30bf,
    ...(_0x1164d5 !== null
      ? {
          sz_ms: _0x1164d5,
        }
      : _0x13b488
        ? {
            sz_err: _0x13b488,
          }
        : {}),
    candidates: _0x2af660,
    chosen: _0x50ef83,
    result: _0x599b9e,
  };
}
export const NET_PHASES = ["dns", "tcp", "tls", "send", "wait", "ttfc"];
export function latchBodyBucket(_0x10704a) {
  if (_0x10704a < 16384) {
    return "lt16k";
  } else if (_0x10704a < 65536) {
    return "lt64k";
  } else if (_0x10704a < 262144) {
    return "lt256k";
  } else {
    return "ge256k";
  }
}
export const CLASSIFY_MAX_KEYS = 8;
export const CLASSIFY_KEY_RE = /^[a-z][a-z_]{0,15}$/;
export const SKIPS = [
  "manual",
  "solver",
  "queued",
  "filler",
  "noContent",
  "busy",
  "blocked",
];
export const OUTCOMES = [
  "completed",
  "aborted",
  "superseded",
  "stalled",
  "error",
  "empty",
];
