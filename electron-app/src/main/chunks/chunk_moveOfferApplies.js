export function moveOfferApplies(_0x2154f5) {
  return (
    _0x2154f5.platform === "darwin" &&
    _0x2154f5.packaged === true &&
    _0x2154f5.mas !== true
  );
}
function headerOf(_0x2546d6, _0x36f680) {
  if (!_0x2546d6 || typeof _0x2546d6 !== "object") {
    return null;
  }
  const _0x1fdc02 = _0x2546d6;
  const _0x2f61fb =
    typeof _0x1fdc02.get === "function"
      ? _0x1fdc02.get(_0x36f680)
      : (_0x1fdc02[_0x36f680] ?? _0x1fdc02[_0x36f680.toLowerCase()]);
  if (typeof _0x2f61fb === "string" && _0x2f61fb.trim()) {
    return _0x2f61fb.trim();
  } else {
    return null;
  }
}
export function isRateLimited(_0x322678) {
  return (
    !!_0x322678 && typeof _0x322678 === "object" && _0x322678.status === 429
  );
}
export function retryAfterMsOf(_0x2b67bc, _0x1787a2 = Date.now()) {
  const _0x3dface =
    _0x2b67bc && typeof _0x2b67bc === "object" ? _0x2b67bc.headers : null;
  const _0x359bac = headerOf(_0x3dface, "retry-after-ms");
  if (_0x359bac !== null && /^\d+(?:\.\d+)?$/.test(_0x359bac)) {
    return Math.round(parseFloat(_0x359bac));
  }
  const _0x406af8 = headerOf(_0x3dface, "retry-after");
  if (_0x406af8 === null) {
    return null;
  }
  if (/^\d+(?:\.\d+)?$/.test(_0x406af8)) {
    return Math.round(parseFloat(_0x406af8) * 1000);
  }
  const _0x52e3f3 = Date.parse(_0x406af8);
  if (Number.isFinite(_0x52e3f3)) {
    return Math.max(0, _0x52e3f3 - _0x1787a2);
  } else {
    return null;
  }
}
