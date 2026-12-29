function parsePsEtime(_0x1ccb0b) {
  const _0x5acc95 = /^(?:(\d+)-)?(?:(\d+):)?(\d+):(\d+)$/.exec(
    String(_0x1ccb0b).trim(),
  );
  if (!_0x5acc95) {
    return null;
  }
  const [, _0x546aa5, _0x292b42, _0x9fd034, _0x282d61] = _0x5acc95;
  if (
    Number(_0x9fd034) > 59 ||
    Number(_0x282d61) > 59 ||
    (_0x292b42 !== undefined && Number(_0x292b42) > 23)
  ) {
    return null;
  }
  return (
    Number(_0x546aa5 || 0) * 86400 +
    Number(_0x292b42 || 0) * 3600 +
    Number(_0x9fd034) * 60 +
    Number(_0x282d61)
  );
}
export function parsePsRows(_0x4ce344) {
  const _0x575243 = [];
  for (const _0x4f5cdc of String(_0x4ce344).split("\n")) {
    const _0x9e4fad = /^\s*(\d+)\s+(\d+)\s+(\S+)\s+(\S.*?)\s*$/.exec(_0x4f5cdc);
    if (!_0x9e4fad) {
      continue;
    }
    const _0x338edc = parsePsEtime(_0x9e4fad[3]);
    if (_0x338edc === null) {
      continue;
    }
    _0x575243.push({
      pid: Number(_0x9e4fad[1]),
      ppid: Number(_0x9e4fad[2]),
      elapsedSec: _0x338edc,
      path: _0x9e4fad[4],
    });
  }
  return _0x575243;
}
