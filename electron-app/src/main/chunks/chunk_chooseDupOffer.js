import { winBasename } from "./chunk_IDENTS.js";
import { compareVersions, offerId } from "./chunk_DIGITS_RE.js";
import {
  UNINSTALLER_NAME,
  containsDir,
  isAbsoluteWinPath,
  normalizeWinPath,
  winDirname,
} from "./chunk_isAbsoluteWinPath.js";
export function chooseDupOffer(_0x4a86ee) {
  const _0x531a08 = [];
  for (const _0xecc705 of _0x4a86ee.installs) {
    if (
      _0xecc705 &&
      !_0x531a08.some((_0x5316ac) =>
        _0x4a86ee.sameDir(_0x5316ac.dir, _0xecc705.dir),
      )
    ) {
      _0x531a08.push(_0xecc705);
    }
  }
  const _0x2bc326 = _0x531a08.find((_0xcdabc6) =>
    _0x4a86ee.sameDir(_0xcdabc6.dir, _0x4a86ee.selfDir),
  );
  const _0x3e394b = _0x531a08.filter(
    (_0x3d612d) => !_0x4a86ee.sameDir(_0x3d612d.dir, _0x4a86ee.selfDir),
  );
  const _0x2093cf = new Set(_0x4a86ee.dismissed ?? []);
  const _0x5d06b8 = _0x3e394b.filter(
    (_0x40eb36) => !_0x2093cf.has(offerId(_0x40eb36)),
  );
  const _0xce7606 = {
    selfScope: _0x2bc326 ? _0x2bc326.scope : "none",
    others: _0x3e394b.length,
  };
  const _0x22738c = _0x5d06b8
    .filter(
      (_0x7b79e6) =>
        compareVersions(_0x7b79e6.version, _0x4a86ee.selfVersion) === 1,
    )
    .sort(
      (_0x3a5d67, _0x58c8b4) =>
        compareVersions(_0x58c8b4.version, _0x3a5d67.version) ?? 0,
    );
  if (_0x22738c.length) {
    return {
      kind: "newer",
      install: _0x22738c[0],
      ..._0xce7606,
    };
  }
  if (!_0x2bc326) {
    return null;
  }
  const _0x39586f = (_0x57e7dd) =>
    compareVersions(_0x57e7dd.version, _0x4a86ee.selfVersion) === -1;
  const _0x1f7fed = _0x5d06b8
    .filter(
      (_0x10e457) =>
        !containsDir(_0x10e457.dir, _0x4a86ee.selfDir, _0x4a86ee.sameDir),
    )
    .sort(
      (_0x328fd9, _0x3e0aa0) =>
        Number(_0x39586f(_0x3e0aa0)) - Number(_0x39586f(_0x328fd9)) ||
        (compareVersions(_0x328fd9.version, _0x3e0aa0.version) ?? 0),
    );
  const _0x4b8342 = _0x1f7fed[0];
  if (_0x4b8342) {
    return {
      kind: _0x39586f(_0x4b8342) ? "older" : "same",
      install: _0x4b8342,
      ..._0xce7606,
    };
  } else {
    return null;
  }
}
export function isSafeUninstallTarget(_0x222357, _0x50ced5, _0x3170d9) {
  if (
    !_0x222357 ||
    !isAbsoluteWinPath(_0x222357.uninstaller) ||
    !UNINSTALLER_NAME.test(winBasename(_0x222357.uninstaller))
  ) {
    return false;
  }
  if (
    !isAbsoluteWinPath(_0x222357.dir) ||
    !_0x3170d9(winDirname(_0x222357.uninstaller), _0x222357.dir)
  ) {
    return false;
  }
  return (
    !!normalizeWinPath(_0x50ced5) &&
    !containsDir(_0x222357.dir, _0x50ced5, _0x3170d9)
  );
}
