const MERGE_MS = 600000;
export const START_PATH = "/api/copilot/start-session";
const STAGE_OF = new Map([
  ["GET /api/auth/me", "session_check"],
  ["POST /api/auth/login", "login"],
  ["POST /api/auth/sms/send", "login"],
  ["POST /api/auth/sms/verify", "login"],
  ["POST /api/auth/device-code", "login"],
  ["POST " + START_PATH, "start"],
]);
function stageOf(_0x98e494) {
  if (_0x98e494.path === "probe") {
    if (
      _0x98e494.startedBy === "launch" ||
      (_0x98e494.startedBy && stageOf(_0x98e494.startedBy))
    ) {
      return "probe";
    } else {
      return null;
    }
  }
  if (_0x98e494.automatic) {
    return null;
  } else {
    return STAGE_OF.get(_0x98e494.method + " " + _0x98e494.path) ?? null;
  }
}
export function addFailure(_0x38fbd1, _0x950ab7, _0x1c473d, _0x5967f0) {
  const _0x8306a1 = stageOf(_0x950ab7);
  if (!_0x8306a1) {
    return null;
  }
  const _0x50da2a =
    _0x950ab7.proxied === null ? "unknown" : _0x950ab7.proxied ? "yes" : "no";
  const _0x1ce456 =
    _0x950ab7.code.replace(/[^A-Za-z0-9_]/g, "").slice(0, 48) || "unknown";
  const _0x21f07b = _0x38fbd1.findIndex(
    (_0x268e63) =>
      _0x268e63.stage === _0x8306a1 &&
      _0x268e63.code === _0x1ce456 &&
      _0x268e63.proxy === _0x50da2a &&
      _0x268e63.direct === _0x950ab7.direct &&
      _0x268e63.version === _0x1c473d &&
      _0x5967f0 - _0x268e63.last < MERGE_MS,
  );
  if (_0x21f07b >= 0) {
    return _0x38fbd1.map((_0x26f003, _0xd0b826) => {
      if (_0xd0b826 === _0x21f07b) {
        return {
          ..._0x26f003,
          last: _0x5967f0,
          n: _0x26f003.n + 1,
        };
      }
      return _0x26f003;
    });
  }
  return [
    ..._0x38fbd1,
    {
      stage: _0x8306a1,
      code: _0x1ce456,
      proxy: _0x50da2a,
      direct: _0x950ab7.direct,
      at: _0x5967f0,
      last: _0x5967f0,
      n: 1,
      version: _0x1c473d,
    },
  ].slice(-10);
}
