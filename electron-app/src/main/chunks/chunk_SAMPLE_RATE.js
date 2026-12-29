import { MIN_TAIL_CHUNK_SEC, RING_SEC } from "./chunk_MIN_TAIL_CHUNK_SEC.js";
export const SAMPLE_RATE = 16000;
export const CHUNK_SEC = 4;
export const VAD_HANGOVER_FRAMES = 5;
export function rms(_0x3e6ca1, _0x3e893b = 0, _0x1ee993 = _0x3e6ca1.length) {
  if (_0x1ee993 <= _0x3e893b) {
    return 0;
  }
  let _0x147c10 = 0;
  for (let _0x570e70 = _0x3e893b; _0x570e70 < _0x1ee993; _0x570e70++) {
    _0x147c10 += _0x3e6ca1[_0x570e70] * _0x3e6ca1[_0x570e70];
  }
  return Math.sqrt(_0x147c10 / (_0x1ee993 - _0x3e893b));
}
export class PcmRing {
  constructor(_0x5f4675 = SAMPLE_RATE, _0x5ce3de = RING_SEC) {
    this.sampleRate = _0x5f4675;
    this.buf = new Int16Array(Math.trunc(_0x5ce3de * _0x5f4675));
  }
  buf;
  writePos = 0;
  count = 0;
  endTimeMs = 0;
  write(_0x864d52, _0x2479e9) {
    let _0x1971a8 = 0;
    let _0x8c6fc0 = _0x864d52.length;
    const _0x459f71 = this.buf.length;
    if (_0x8c6fc0 > _0x459f71) {
      _0x1971a8 = _0x8c6fc0 - _0x459f71;
      _0x8c6fc0 = _0x459f71;
    }
    const _0x519423 = Math.min(_0x8c6fc0, _0x459f71 - this.writePos);
    this.buf.set(
      _0x864d52.subarray(_0x1971a8, _0x1971a8 + _0x519423),
      this.writePos,
    );
    if (_0x8c6fc0 > _0x519423) {
      this.buf.set(
        _0x864d52.subarray(_0x1971a8 + _0x519423, _0x1971a8 + _0x8c6fc0),
        0,
      );
    }
    this.writePos = (this.writePos + _0x8c6fc0) % _0x459f71;
    this.count = Math.min(_0x459f71, this.count + _0x8c6fc0);
    this.endTimeMs = _0x2479e9;
  }
  clear() {
    this.writePos = 0;
    this.count = 0;
    this.endTimeMs = 0;
  }
  sizeSamples() {
    return this.count;
  }
  bounds() {
    if (this.count === 0) {
      return null;
    }
    return [
      this.endTimeMs - Math.trunc((this.count * 1000) / this.sampleRate),
      this.endTimeMs,
    ];
  }
  slice(_0x4deae7, _0x1f42de) {
    if (this.count === 0 || _0x1f42de <= _0x4deae7) {
      return new Int16Array(0);
    }
    const _0x225794 = this.sampleRate;
    const _0x203f51 =
      this.endTimeMs - Math.trunc((this.count * 1000) / _0x225794);
    const _0x391a82 = Math.max(_0x4deae7, _0x203f51);
    const _0x1fd442 = Math.min(_0x1f42de, this.endTimeMs);
    if (_0x1fd442 <= _0x391a82) {
      return new Int16Array(0);
    }
    const _0x3a2433 = (_0x111913, _0x174cce, _0x5455b1) =>
      Math.min(_0x5455b1, Math.max(_0x174cce, _0x111913));
    const _0x1c6619 = _0x3a2433(
      Math.trunc(((_0x391a82 - _0x203f51) * _0x225794) / 1000),
      0,
      this.count,
    );
    const _0x18efcb = _0x3a2433(
      Math.trunc(((_0x1fd442 - _0x203f51) * _0x225794) / 1000),
      _0x1c6619,
      this.count,
    );
    const _0x3c477a = _0x18efcb - _0x1c6619;
    const _0x15a3f5 = new Int16Array(_0x3c477a);
    const _0x554677 = this.buf.length;
    const _0x2d70af = (this.writePos - this.count + _0x554677) % _0x554677;
    const _0x55786f = (_0x2d70af + _0x1c6619) % _0x554677;
    const _0x411fc8 = Math.min(_0x3c477a, _0x554677 - _0x55786f);
    _0x15a3f5.set(this.buf.subarray(_0x55786f, _0x55786f + _0x411fc8), 0);
    if (_0x3c477a > _0x411fc8) {
      _0x15a3f5.set(this.buf.subarray(0, _0x3c477a - _0x411fc8), _0x411fc8);
    }
    return _0x15a3f5;
  }
}
function chunkLengths(_0x311081, _0x12786d = SAMPLE_RATE) {
  const _0x45c70e = Math.trunc(CHUNK_SEC * _0x12786d);
  const _0x4ca2a1 = Math.trunc(MIN_TAIL_CHUNK_SEC * _0x12786d);
  const _0x253b36 = [];
  let _0x490766 = 0;
  while (_0x490766 < _0x311081) {
    const _0x2d6eff = Math.min(_0x490766 + _0x45c70e, _0x311081);
    if (
      _0x2d6eff - _0x490766 === _0x45c70e ||
      _0x2d6eff - _0x490766 >= _0x4ca2a1
    ) {
      _0x253b36.push(_0x2d6eff - _0x490766);
    }
    _0x490766 = _0x2d6eff;
  }
  return _0x253b36;
}
export function chunk(_0x2a396a, _0x1cc6b3 = SAMPLE_RATE) {
  const _0x45ebac = Math.trunc(CHUNK_SEC * _0x1cc6b3);
  const _0x30ce3e = [];
  let _0x497f56 = 0;
  for (const _0x40d41f of chunkLengths(_0x2a396a.length, _0x1cc6b3)) {
    _0x30ce3e.push(_0x2a396a.subarray(_0x497f56, _0x497f56 + _0x40d41f));
    _0x497f56 += _0x45ebac;
  }
  return _0x30ce3e;
}
