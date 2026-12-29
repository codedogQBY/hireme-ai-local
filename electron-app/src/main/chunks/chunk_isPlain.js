const isPlain = (_0x19d2ae) => {
  if (!_0x19d2ae || typeof _0x19d2ae !== "object") {
    return false;
  }
  const _0x4306e1 = Object.getPrototypeOf(_0x19d2ae);
  return _0x4306e1 === Object.prototype || _0x4306e1 === null;
};
export function sameRequest(_0x4d5219, _0x35e4af, _0x92a21c = 0) {
  if (_0x4d5219 === _0x35e4af) {
    return true;
  }
  if (_0x92a21c > 8) {
    return false;
  }
  if (Array.isArray(_0x4d5219) || Array.isArray(_0x35e4af)) {
    if (
      !Array.isArray(_0x4d5219) ||
      !Array.isArray(_0x35e4af) ||
      _0x4d5219.length !== _0x35e4af.length
    ) {
      return false;
    }
    for (let _0x31feb3 = 0; _0x31feb3 < _0x4d5219.length; _0x31feb3++) {
      if (
        !sameRequest(_0x4d5219[_0x31feb3], _0x35e4af[_0x31feb3], _0x92a21c + 1)
      ) {
        return false;
      }
    }
    return true;
  }
  if (!isPlain(_0x4d5219) || !isPlain(_0x35e4af)) {
    return false;
  }
  const _0x2f85c1 = new Set([
    ...Object.keys(_0x4d5219),
    ...Object.keys(_0x35e4af),
  ]);
  for (const _0xea7376 of _0x2f85c1) {
    if (
      !sameRequest(_0x4d5219[_0xea7376], _0x35e4af[_0xea7376], _0x92a21c + 1)
    ) {
      return false;
    }
  }
  return true;
}
