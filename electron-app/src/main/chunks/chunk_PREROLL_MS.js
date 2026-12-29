export const PREROLL_MS = 600;
export const MARK_STALE_MS = 10000;
export const MAX_MARKS$1 = 8;
const EXACT_MARK_PAD_MS = 150;
const MARK_END_TRIM_MS = 300;
export function windowRange(_0x2c6ba3) {
  const _0xbbd726 =
    _0x2c6ba3.startMs -
    (_0x2c6ba3.exactStart
      ? EXACT_MARK_PAD_MS
      : _0x2c6ba3.markId
        ? PREROLL_MS
        : 0);
  const _0x38f34e = _0x2c6ba3.exactEnd
    ? _0x2c6ba3.endMs + EXACT_MARK_PAD_MS
    : _0x2c6ba3.markId
      ? _0x2c6ba3.endMs - MARK_END_TRIM_MS
      : _0x2c6ba3.endMs;
  return [_0xbbd726, Math.max(_0xbbd726, _0x38f34e)];
}
export const TIMEOUT = Symbol("timeout");
export function countTrue(_0x14195e) {
  let _0x5b7818 = 0;
  for (const _0x45b235 of _0x14195e) {
    if (_0x45b235) {
      _0x5b7818++;
    }
  }
  return _0x5b7818;
}
export function weakerEvidence(_0x5c6019, _0x3d8464) {
  if (
    !_0x5c6019 ||
    !_0x3d8464 ||
    _0x5c6019.length === 0 ||
    _0x3d8464.length === 0
  ) {
    return undefined;
  }
  const _0x1b16f7 = countTrue(_0x5c6019);
  const _0x2d3314 = countTrue(_0x3d8464);
  const _0x2973d9 = _0x1b16f7 / _0x5c6019.length;
  const _0x4f3682 = _0x2d3314 / _0x3d8464.length;
  if (
    _0x2973d9 < _0x4f3682 ||
    (_0x2973d9 === _0x4f3682 && _0x1b16f7 <= _0x2d3314)
  ) {
    return _0x5c6019;
  } else {
    return _0x3d8464;
  }
}
