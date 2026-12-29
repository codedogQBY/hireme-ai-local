export function trackRequest(_0x28b5e0, _0x4ee5ef) {
  const _0x5a284f = Object.create(_0x28b5e0);
  _0x5a284f.addRequest = (_0x265ee8, _0x5caa4d) => {
    _0x4ee5ef.req = _0x265ee8;
    _0x4ee5ef.timing = watchRequest(_0x265ee8);
    _0x28b5e0.addRequest(_0x265ee8, _0x5caa4d);
  };
  return _0x5a284f;
}
const netTimings = new WeakMap();
export function netTimingOf(_0x1d30d8) {
  if (_0x1d30d8 && typeof _0x1d30d8 === "object") {
    return netTimings.get(_0x1d30d8);
  } else {
    return undefined;
  }
}
export function keepNetTiming(_0x3ad9be, _0x4b37eb) {
  try {
    if (_0x4b37eb && _0x3ad9be && typeof _0x3ad9be === "object") {
      netTimings.set(_0x3ad9be, _0x4b37eb);
    }
  } catch {}
}
function watchRequest(_0x34aac3) {
  try {
    const _0x476195 = () => performance.now();
    const _0xd483a2 = {
      start: _0x476195(),
      reused: null,
    };
    _0x34aac3.once("socket", (_0x955cc5) => {
      _0xd483a2.reused = _0x34aac3.reusedSocket === true;
      if (
        _0xd483a2.reused ||
        !_0x955cc5 ||
        typeof _0x955cc5.once !== "function"
      ) {
        return;
      }
      _0x955cc5.once("lookup", () => {
        _0xd483a2.lookup = _0x476195();
      });
      _0x955cc5.once("connect", () => {
        _0xd483a2.connect = _0x476195();
      });
      _0x955cc5.once("secureConnect", () => {
        _0xd483a2.secure = _0x476195();
      });
    });
    _0x34aac3.once("finish", () => {
      _0xd483a2.sent = _0x476195();
    });
    _0x34aac3.once("response", () => {
      _0xd483a2.headers = _0x476195();
    });
    return _0xd483a2;
  } catch {
    return undefined;
  }
}
export const entrancePool = new Map();
