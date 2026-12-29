function isOwnHelperPath(_0x7cd28d, _0x1c0361, _0x1a6d9e) {
  if (!_0x7cd28d || !_0x1c0361 || !_0x1a6d9e || !_0x1c0361.endsWith(".app")) {
    return false;
  }
  const _0x4ff35c = _0x1c0361 + "/Contents/Frameworks/" + _0x1a6d9e + " Helper";
  if (!_0x7cd28d.startsWith(_0x4ff35c)) {
    return false;
  }
  return /^(?: \([A-Za-z ]+\))?\.app\/Contents\/MacOS\/[^/]+$/.test(
    _0x7cd28d.slice(_0x4ff35c.length),
  );
}
export function selectOrphansToKill(_0x592bce, _0x36b893, _0x2bc3e3) {
  if (!_0x36b893 || !Array.isArray(_0x36b893.renderers)) {
    return [];
  }
  const _0x32b5b1 = _0x2bc3e3.toleranceMs ?? 5000;
  const _0x3c70ca = _0x2bc3e3.bundleRoots.filter(
    (_0x4f2a3a) => typeof _0x4f2a3a === "string" && _0x4f2a3a.endsWith(".app"),
  );
  const _0x458ac8 = new Map();
  for (const _0x4e5b4a of _0x36b893.renderers) {
    if (
      _0x4e5b4a &&
      Number.isInteger(_0x4e5b4a.pid) &&
      _0x4e5b4a.pid > 1 &&
      Number.isFinite(_0x4e5b4a.createdAt)
    ) {
      _0x458ac8.set(_0x4e5b4a.pid, _0x4e5b4a.createdAt);
    }
  }
  const _0x39d990 = [];
  for (const _0x4b2d2c of _0x592bce) {
    const _0x44a399 = _0x458ac8.get(_0x4b2d2c.pid);
    if (_0x44a399 === undefined) {
      continue;
    }
    if (
      _0x4b2d2c.pid <= 1 ||
      _0x4b2d2c.pid === _0x2bc3e3.selfPid ||
      _0x4b2d2c.ppid !== 1
    ) {
      continue;
    }
    if (
      !_0x3c70ca.some((_0x44bff8) =>
        isOwnHelperPath(_0x4b2d2c.path, _0x44bff8, _0x2bc3e3.productName),
      )
    ) {
      continue;
    }
    const _0x22a6eb = _0x2bc3e3.nowMs - _0x4b2d2c.elapsedSec * 1000;
    if (Math.abs(_0x22a6eb - _0x44a399) > _0x32b5b1) {
      continue;
    }
    if (!_0x39d990.includes(_0x4b2d2c.pid)) {
      _0x39d990.push(_0x4b2d2c.pid);
    }
  }
  return _0x39d990;
}
export function parseRendererPidFile(_0x518d4b) {
  const _0x5dc5c3 = _0x518d4b;
  if (
    !_0x5dc5c3 ||
    _0x5dc5c3.v !== 1 ||
    !Number.isInteger(_0x5dc5c3.mainPid) ||
    typeof _0x5dc5c3.bundle !== "string" ||
    !Array.isArray(_0x5dc5c3.renderers)
  ) {
    return null;
  }
  const _0xaaf31f = _0x5dc5c3.renderers.filter(
    (_0x4bb117) =>
      !!_0x4bb117 &&
      Number.isInteger(_0x4bb117.pid) &&
      _0x4bb117.pid > 1 &&
      Number.isFinite(_0x4bb117.createdAt),
  );
  return {
    v: 1,
    mainPid: _0x5dc5c3.mainPid,
    bundle: _0x5dc5c3.bundle,
    renderers: _0xaaf31f,
  };
}
