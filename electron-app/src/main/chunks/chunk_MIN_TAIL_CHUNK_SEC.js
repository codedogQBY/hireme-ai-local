export const MIN_TAIL_CHUNK_SEC = 2;
export const RING_SEC = 30;
export const SPEAKER_EMBEDDING_DIM = 192;
const MAGIC = 1213616177;
export function encodeVoiceprint(_0x4f9951) {
  const _0x472237 = _0x4f9951.length ? _0x4f9951[0].length : 0;
  const _0x295756 = Buffer.alloc(16 + _0x4f9951.length * _0x472237 * 4);
  _0x295756.writeInt32LE(MAGIC, 0);
  _0x295756.writeInt32LE(1, 4);
  _0x295756.writeInt32LE(_0x4f9951.length, 8);
  _0x295756.writeInt32LE(_0x472237, 12);
  let _0x323839 = 16;
  for (const _0x4d6889 of _0x4f9951) {
    if (_0x4d6889.length !== _0x472237) {
      throw new Error("ragged voiceprint");
    }
    for (let _0x3c29c6 = 0; _0x3c29c6 < _0x472237; _0x3c29c6++) {
      _0x295756.writeFloatLE(_0x4d6889[_0x3c29c6], _0x323839);
      _0x323839 += 4;
    }
  }
  return _0x295756;
}
export function decodeVoiceprint(_0x55758a, _0x129851 = SPEAKER_EMBEDDING_DIM) {
  if (_0x55758a.length < 16) {
    return [];
  }
  if (_0x55758a.readInt32LE(0) !== MAGIC || _0x55758a.readInt32LE(4) !== 1) {
    return [];
  }
  const _0x37600f = _0x55758a.readInt32LE(8);
  const _0x24837b = _0x55758a.readInt32LE(12);
  if (_0x37600f <= 0 || _0x37600f > 1000 || _0x24837b !== _0x129851) {
    return [];
  }
  if (_0x55758a.length !== 16 + _0x37600f * _0x24837b * 4) {
    return [];
  }
  const _0x1fba6d = [];
  let _0x1bb052 = 16;
  for (let _0x2dc996 = 0; _0x2dc996 < _0x37600f; _0x2dc996++) {
    const _0x8736f3 = new Float32Array(_0x24837b);
    for (let _0x3f3fe1 = 0; _0x3f3fe1 < _0x24837b; _0x3f3fe1++) {
      _0x8736f3[_0x3f3fe1] = _0x55758a.readFloatLE(_0x1bb052);
      _0x1bb052 += 4;
    }
    _0x1fba6d.push(_0x8736f3);
  }
  return _0x1fba6d;
}
