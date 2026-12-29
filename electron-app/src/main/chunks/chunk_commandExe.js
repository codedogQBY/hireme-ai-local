import { winBasename } from "./chunk_IDENTS.js";
import { parseVersion } from "./chunk_stripZeros.js";
import {
  UNINSTALLER_NAME,
  isAbsoluteWinPath,
  normalizeWinPath,
  winDirname,
} from "./chunk_isAbsoluteWinPath.js";
function commandExe(_0x42931e) {
  const _0x40dfe6 = String(_0x42931e ?? "").trim();
  if (_0x40dfe6.startsWith('"')) {
    const _0x1f826e = _0x40dfe6.indexOf('"', 1);
    if (_0x1f826e > 1) {
      return _0x40dfe6.slice(1, _0x1f826e);
    } else {
      return null;
    }
  }
  const _0x2efd3b = /^(.+?\.exe)(?=\s|$)/i.exec(_0x40dfe6);
  if (_0x2efd3b) {
    return _0x2efd3b[1];
  } else {
    return null;
  }
}
function displayIconExe(_0x120f37) {
  let _0x201035 = String(_0x120f37 ?? "").trim();
  const _0x40306a = /^(.*?),\s*-?\d+$/.exec(_0x201035);
  if (_0x40306a) {
    _0x201035 = _0x40306a[1].trim();
  }
  if (
    _0x201035.length >= 2 &&
    _0x201035.startsWith('"') &&
    _0x201035.endsWith('"')
  ) {
    _0x201035 = _0x201035.slice(1, -1);
  }
  if (/\.exe$/i.test(_0x201035)) {
    return _0x201035;
  } else {
    return null;
  }
}
export function installFromRegValues(_0x2637e4, _0x36f988, _0x47dadc) {
  if (!_0x2637e4 || !_0x36f988) {
    return null;
  }
  const _0x4d25ba = commandExe(_0x2637e4.uninstallstring ?? "");
  if (
    !_0x4d25ba ||
    !isAbsoluteWinPath(_0x4d25ba) ||
    !UNINSTALLER_NAME.test(winBasename(_0x4d25ba))
  ) {
    return null;
  }
  const _0x1d65ca = (_0x36f988.installlocation ?? "").trim();
  const _0x374c76 = normalizeWinPath(_0x1d65ca);
  if (
    !_0x374c76 ||
    !isAbsoluteWinPath(_0x1d65ca) ||
    _0x374c76 !== normalizeWinPath(winDirname(_0x4d25ba))
  ) {
    return null;
  }
  const _0x2f4762 = (_0x2637e4.displayversion ?? "").trim();
  const _0x23df6a = displayIconExe(_0x2637e4.displayicon ?? "");
  const _0x3e0e68 =
    _0x23df6a &&
    isAbsoluteWinPath(_0x23df6a) &&
    !UNINSTALLER_NAME.test(winBasename(_0x23df6a)) &&
    normalizeWinPath(winDirname(_0x23df6a)) === _0x374c76
      ? _0x23df6a
      : null;
  return {
    source: _0x47dadc,
    scope: _0x47dadc === "HKCU" ? "user" : "machine",
    dir: _0x1d65ca,
    key: _0x374c76,
    version: parseVersion(_0x2f4762) ? _0x2f4762 : null,
    uninstaller: _0x4d25ba,
    exe: _0x3e0e68,
  };
}
