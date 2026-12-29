import { VERSION_RE } from "./chunk_IDENTS.js";
const stripZeros = (_0x2898a5) => _0x2898a5.replace(/^0+(?=\d)/, "");
export function compareDigits(_0x5d0534, _0x2a2b3d) {
  const _0x10a9f4 = stripZeros(_0x5d0534);
  const _0x4acf62 = stripZeros(_0x2a2b3d);
  if (_0x10a9f4.length !== _0x4acf62.length) {
    if (_0x10a9f4.length < _0x4acf62.length) {
      return -1;
    } else {
      return 1;
    }
  }
  if (_0x10a9f4 === _0x4acf62) {
    return 0;
  } else if (_0x10a9f4 < _0x4acf62) {
    return -1;
  } else {
    return 1;
  }
}
export function parseVersion(_0x35c033) {
  if (typeof _0x35c033 !== "string") {
    return null;
  }
  const _0x4e6214 = VERSION_RE.exec(_0x35c033.trim());
  if (!_0x4e6214) {
    return null;
  }
  return {
    core: _0x4e6214[1].split(".").map(stripZeros),
    pre: _0x4e6214[2] ? _0x4e6214[2].split(".") : [],
  };
}
