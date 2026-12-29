export const uint = (_0x38e879) => {
  let _0xa1cb8a = Math.floor(_0x38e879).toString(16);
  if (_0xa1cb8a.length % 2) {
    _0xa1cb8a = "0" + _0xa1cb8a;
  }
  return Buffer.from(_0xa1cb8a, "hex");
};
export const uint64 = (_0x36d944) => {
  const _0x4cc39f = Buffer.alloc(8);
  _0x4cc39f.writeBigUInt64BE(BigInt(_0x36d944));
  return _0x4cc39f;
};
export const float64 = (_0x28dea7) => {
  const _0x298451 = Buffer.alloc(8);
  _0x298451.writeDoubleBE(_0x28dea7);
  return _0x298451;
};
function size(_0x2e4d8b) {
  let _0x2f08a0 = 1;
  while (_0x2e4d8b >= 2 ** (_0x2f08a0 * 7) - 1) {
    _0x2f08a0++;
  }
  const _0x2993ca = uint64(_0x2e4d8b).subarray(8 - _0x2f08a0);
  _0x2993ca[0] |= 128 >> (_0x2f08a0 - 1);
  return _0x2993ca;
}
export function element(_0x2c3598, ..._0x34581b) {
  const _0x208f3c = _0x34581b.reduce(
    (_0x303463, _0x309b24) => _0x303463 + _0x309b24.length,
    0,
  );
  return Buffer.concat([
    Buffer.from(_0x2c3598, "hex"),
    size(_0x208f3c),
    ..._0x34581b,
  ]);
}
