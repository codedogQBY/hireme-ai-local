export function decodeRegFile(_0x1c20d8) {
  if (_0x1c20d8.length >= 2 && _0x1c20d8[0] === 255 && _0x1c20d8[1] === 254) {
    return new TextDecoder("utf-16le").decode(_0x1c20d8.subarray(2));
  }
  if (
    _0x1c20d8.length >= 3 &&
    _0x1c20d8[0] === 239 &&
    _0x1c20d8[1] === 187 &&
    _0x1c20d8[2] === 191
  ) {
    return new TextDecoder("utf-8").decode(_0x1c20d8.subarray(3));
  }
  return new TextDecoder("utf-8").decode(_0x1c20d8);
}
const QUOTED = '"((?:[^"\\\\]|\\\\.)*)"';
const VALUE_LINE_RE = new RegExp("^" + QUOTED + "=(.*)$");
const STRING_DATA_RE = new RegExp("^" + QUOTED + "$");
const unescapeReg = (_0xf01af6) => _0xf01af6.replace(/\\(.)/g, "$1");
function fullKeyName(_0xb0f999) {
  return String(_0xb0f999)
    .replace(/^HKLM(?=\\)/i, "HKEY_LOCAL_MACHINE")
    .replace(/^HKCU(?=\\)/i, "HKEY_CURRENT_USER")
    .toLowerCase();
}
export function parseRegExport(_0x2cc1c0, _0x1ee02c) {
  const _0x21c567 = fullKeyName(_0x1ee02c);
  const _0x9c6848 = {};
  let _0x565bf2 = false;
  let _0x467745 = false;
  let _0x22e901 = false;
  for (const _0x582c63 of String(_0x2cc1c0)
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)) {
    const _0x55e2a4 = _0x582c63.replace(/\s+$/, "");
    if (_0x22e901) {
      _0x22e901 = _0x55e2a4.endsWith("\\");
      continue;
    }
    const _0x55330e = /^\[(.*)\]$/.exec(_0x55e2a4);
    if (_0x55330e) {
      _0x467745 = fullKeyName(_0x55330e[1]) === _0x21c567;
      if (_0x467745) {
        _0x565bf2 = true;
      }
      continue;
    }
    if (!_0x467745) {
      continue;
    }
    const _0x4a9c76 = VALUE_LINE_RE.exec(_0x55e2a4);
    if (!_0x4a9c76) {
      continue;
    }
    const _0x3de432 = STRING_DATA_RE.exec(_0x4a9c76[2]);
    if (_0x3de432) {
      _0x9c6848[unescapeReg(_0x4a9c76[1]).toLowerCase()] = unescapeReg(
        _0x3de432[1],
      );
    } else {
      _0x22e901 = _0x4a9c76[2].endsWith("\\");
    }
  }
  if (_0x565bf2) {
    return _0x9c6848;
  } else {
    return null;
  }
}
