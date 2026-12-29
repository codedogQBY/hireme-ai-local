export function isAbsoluteWinPath(_0x300287) {
  return (
    /^[A-Za-z]:[\\/]/.test(_0x300287) ||
    /^[\\/]{2}[^\\/]+[\\/][^\\/]+/.test(_0x300287)
  );
}
export function winDirname(_0x7b8161) {
  const _0x58b6b0 = String(_0x7b8161).replace(/\//g, "\\").replace(/\\+$/, "");
  const _0x536a86 = _0x58b6b0.lastIndexOf("\\");
  if (_0x536a86 < 0) {
    return "";
  }
  if (_0x536a86 === 2 && _0x58b6b0[1] === ":") {
    return _0x58b6b0.slice(0, 3);
  }
  return _0x58b6b0.slice(0, _0x536a86);
}
export function normalizeWinPath(_0x5a1f86) {
  let _0x20fc8e = String(_0x5a1f86 ?? "").trim();
  if (
    _0x20fc8e.length >= 2 &&
    _0x20fc8e.startsWith('"') &&
    _0x20fc8e.endsWith('"')
  ) {
    _0x20fc8e = _0x20fc8e.slice(1, -1).trim();
  }
  _0x20fc8e = _0x20fc8e.replace(/\//g, "\\");
  if (/^\\\\\?\\UNC\\/i.test(_0x20fc8e)) {
    _0x20fc8e = "\\\\" + _0x20fc8e.slice(8);
  } else if (/^\\\\[?.]\\/.test(_0x20fc8e)) {
    _0x20fc8e = _0x20fc8e.slice(4);
  }
  const _0x1a98c2 = _0x20fc8e.startsWith("\\\\");
  const _0x6b41af = [];
  const _0x4d3717 = (_0x1a98c2 ? _0x20fc8e.slice(2) : _0x20fc8e).split("\\");
  const _0x5a874b = _0x1a98c2
    ? 2
    : /^[A-Za-z]:$/.test(_0x4d3717[0] || "")
      ? 1
      : 0;
  for (const _0x393720 of _0x4d3717) {
    if (_0x393720 === "" || _0x393720 === ".") {
      continue;
    }
    if (_0x393720 === "..") {
      if (_0x6b41af.length > _0x5a874b) {
        _0x6b41af.pop();
      }
      continue;
    }
    const _0x185dcf = _0x393720.replace(/[. ]+$/, "");
    if (_0x185dcf) {
      _0x6b41af.push(_0x185dcf);
    }
  }
  if (!_0x6b41af.length) {
    return "";
  }
  const _0x554c96 = (_0x1a98c2 ? "\\\\" : "") + _0x6b41af.join("\\");
  return (
    /^[A-Za-z]:$/.test(_0x554c96) ? _0x554c96 + "\\" : _0x554c96
  ).toLowerCase();
}
export function sameDirBy(_0x4a11d6) {
  return (_0x27baef, _0x111669) => {
    const _0x54f909 = normalizeWinPath(_0x27baef);
    if (_0x54f909 && _0x54f909 === normalizeWinPath(_0x111669)) {
      return true;
    }
    const _0x4aaf04 = _0x4a11d6(_0x27baef);
    return _0x4aaf04 !== null && _0x4aaf04 === _0x4a11d6(_0x111669);
  };
}
export function containsDir(_0x52b734, _0x455bb8, _0x5ce2a1) {
  let _0x51eb82 = _0x455bb8;
  for (let _0x5ccb4e = 0; _0x51eb82 && _0x5ccb4e < 64; _0x5ccb4e++) {
    if (_0x5ce2a1(_0x52b734, _0x51eb82)) {
      return true;
    }
    const _0x189048 = winDirname(_0x51eb82);
    if (
      !_0x189048 ||
      !isAbsoluteWinPath(_0x189048) ||
      normalizeWinPath(_0x189048) === normalizeWinPath(_0x51eb82)
    ) {
      return false;
    }
    _0x51eb82 = _0x189048;
  }
  return false;
}
export const UNINSTALLER_NAME = /^Uninstall [^\\/]+\.exe$/i;
