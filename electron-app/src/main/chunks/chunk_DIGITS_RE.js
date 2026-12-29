import { compareDigits, parseVersion } from "./chunk_stripZeros.js";
const DIGITS_RE = /^\d+$/;
function comparePrerelease(_0x3bee4b, _0x1cdf96) {
  if (!_0x3bee4b.length || !_0x1cdf96.length) {
    if (_0x3bee4b.length === _0x1cdf96.length) {
      return 0;
    } else if (_0x3bee4b.length) {
      return -1;
    } else {
      return 1;
    }
  }
  for (
    let _0x507531 = 0;
    _0x507531 < Math.min(_0x3bee4b.length, _0x1cdf96.length);
    _0x507531++
  ) {
    const _0xe9ef5f = DIGITS_RE.test(_0x3bee4b[_0x507531]);
    const _0x491336 = DIGITS_RE.test(_0x1cdf96[_0x507531]);
    if (_0xe9ef5f && _0x491336) {
      const _0x5ef069 = compareDigits(
        _0x3bee4b[_0x507531],
        _0x1cdf96[_0x507531],
      );
      if (_0x5ef069) {
        return _0x5ef069;
      }
    } else if (_0xe9ef5f !== _0x491336) {
      if (_0xe9ef5f) {
        return -1;
      } else {
        return 1;
      }
    } else if (_0x3bee4b[_0x507531] !== _0x1cdf96[_0x507531]) {
      if (_0x3bee4b[_0x507531] < _0x1cdf96[_0x507531]) {
        return -1;
      } else {
        return 1;
      }
    }
  }
  if (_0x3bee4b.length === _0x1cdf96.length) {
    return 0;
  } else if (_0x3bee4b.length < _0x1cdf96.length) {
    return -1;
  } else {
    return 1;
  }
}
export function compareVersions(_0x34f48e, _0x202b25) {
  const _0x2c2f4d = parseVersion(_0x34f48e);
  const _0x18091e = parseVersion(_0x202b25);
  if (!_0x2c2f4d || !_0x18091e) {
    return null;
  }
  for (
    let _0x29cf72 = 0;
    _0x29cf72 < Math.max(_0x2c2f4d.core.length, _0x18091e.core.length);
    _0x29cf72++
  ) {
    const _0x149b3c = compareDigits(
      _0x2c2f4d.core[_0x29cf72] ?? "0",
      _0x18091e.core[_0x29cf72] ?? "0",
    );
    if (_0x149b3c) {
      return _0x149b3c;
    }
  }
  return comparePrerelease(_0x2c2f4d.pre, _0x18091e.pre);
}
export function isNewerVersion(_0x2ba800, _0x304eed) {
  return compareVersions(_0x2ba800, _0x304eed) === 1;
}
export function offerId(_0x1b501a) {
  return _0x1b501a.key + "|" + (_0x1b501a.version ?? "");
}
export function parseDismissed(_0x5816d1) {
  const _0x17d9b4 = _0x5816d1;
  if (!_0x17d9b4 || _0x17d9b4.v !== 1 || !Array.isArray(_0x17d9b4.dismissed)) {
    return [];
  }
  return _0x17d9b4.dismissed
    .filter(
      (_0x4abca1) =>
        typeof _0x4abca1 === "string" &&
        _0x4abca1.length > 0 &&
        _0x4abca1.length <= 1024,
    )
    .slice(-20);
}
