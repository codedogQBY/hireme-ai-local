import { MAX_LOCAL_TOKENS, tokens } from "./chunk_MAX_LOCAL_TOKENS.js";
export function pcmMs(_0x46966b) {
  return (_0x46966b.length >> 1) / 16;
}
export class PreRollRing {
  constructor(_0x58efc4) {
    this.capMs = _0x58efc4;
  }
  ring = [];
  ringMs = 0;
  keep(_0x278424) {
    const _0x178a06 = Buffer.from(_0x278424);
    this.ring.push(_0x178a06);
    this.ringMs += pcmMs(_0x178a06);
    const _0x4121f0 = this.capMs();
    while (
      this.ring.length > 1 &&
      this.ringMs - pcmMs(this.ring[0]) >= _0x4121f0
    ) {
      this.ringMs -= pcmMs(this.ring.shift());
    }
  }
  take() {
    const _0x544f02 = this.ring;
    this.ring = [];
    this.ringMs = 0;
    return _0x544f02;
  }
  get ms() {
    return this.ringMs;
  }
}
const ANCHOR_MIN_TOKENS = 2;
const MAX_CLOUD_TOKENS = 512;
function longest(
  _0x504c7c,
  _0x731174,
  _0x3752c2,
  _0x4ccfb5,
  _0x2f5a44,
  _0x444c9a,
) {
  const _0x43bb3e = _0x444c9a - _0x2f5a44;
  let _0x2d3558 = new Int32Array(_0x43bb3e + 1);
  let _0x14eca1 = new Int32Array(_0x43bb3e + 1);
  let _0x317077 = [_0x731174, _0x2f5a44, 0];
  for (let _0x51cf61 = _0x731174; _0x51cf61 < _0x3752c2; _0x51cf61++) {
    for (let _0x8d5fa7 = _0x2f5a44; _0x8d5fa7 < _0x444c9a; _0x8d5fa7++) {
      const _0x9a0dbc =
        _0x504c7c[_0x51cf61] === _0x4ccfb5[_0x8d5fa7]
          ? _0x2d3558[_0x8d5fa7 - _0x2f5a44] + 1
          : 0;
      _0x14eca1[_0x8d5fa7 - _0x2f5a44 + 1] = _0x9a0dbc;
      if (_0x9a0dbc > _0x317077[2]) {
        _0x317077 = [
          _0x51cf61 - _0x9a0dbc + 1,
          _0x8d5fa7 - _0x9a0dbc + 1,
          _0x9a0dbc,
        ];
      }
    }
    const _0x16d470 = _0x2d3558;
    _0x2d3558 = _0x14eca1;
    _0x14eca1 = _0x16d470;
    _0x14eca1[0] = 0;
  }
  return _0x317077;
}
export function align(_0x5ee047, _0x43a89d) {
  const _0x29eb69 = tokens(_0x5ee047);
  const _0x37e854 = [];
  const _0x2490e9 = [];
  const _0x414b70 = [];
  _0x43a89d.forEach((_0x592786, _0x434105) => {
    _0x414b70.push(_0x37e854.length);
    for (const _0x54a1fa of tokens(_0x592786)) {
      _0x37e854.push(_0x54a1fa.t);
      _0x2490e9.push(_0x434105);
    }
  });
  if (
    _0x29eb69.length > MAX_CLOUD_TOKENS ||
    _0x37e854.length > MAX_LOCAL_TOKENS
  ) {
    return null;
  }
  const _0x39f760 = _0x29eb69.map((_0x1ef074) => _0x1ef074.t);
  const _0x37725f = new Uint8Array(_0x39f760.length);
  let _0x4ac9ea = 0;
  let _0x1e4018 = -1;
  let _0x19f43b = -1;
  const _0x4ed9b2 = [[0, _0x39f760.length, 0, _0x37e854.length]];
  while (_0x4ed9b2.length) {
    const [_0x2da705, _0x4b566b, _0x14afc9, _0xf6d9ba] = _0x4ed9b2.pop();
    if (
      _0x4b566b - _0x2da705 < ANCHOR_MIN_TOKENS ||
      _0xf6d9ba - _0x14afc9 < ANCHOR_MIN_TOKENS
    ) {
      continue;
    }
    const [_0x2e91fb, _0x322ee4, _0x12f9e1] = longest(
      _0x39f760,
      _0x2da705,
      _0x4b566b,
      _0x37e854,
      _0x14afc9,
      _0xf6d9ba,
    );
    if (_0x12f9e1 < ANCHOR_MIN_TOKENS) {
      continue;
    }
    for (
      let _0x2ef2c3 = _0x2e91fb;
      _0x2ef2c3 < _0x2e91fb + _0x12f9e1;
      _0x2ef2c3++
    ) {
      _0x37725f[_0x2ef2c3] = 1;
    }
    _0x4ac9ea += _0x12f9e1;
    if (_0x1e4018 < 0 || _0x2e91fb < _0x1e4018) {
      _0x1e4018 = _0x2e91fb;
      _0x19f43b = _0x322ee4;
    }
    _0x4ed9b2.push(
      [_0x2e91fb + _0x12f9e1, _0x4b566b, _0x322ee4 + _0x12f9e1, _0xf6d9ba],
      [_0x2da705, _0x2e91fb, _0x14afc9, _0x322ee4],
    );
  }
  const _0x774513 = [];
  for (let _0x5ef16b = 0; _0x5ef16b < _0x39f760.length; _0x5ef16b++) {
    if (true) {
      if (_0x37725f[_0x5ef16b]) {
        continue;
      }
      let _0x45bbdc = _0x5ef16b;
      while (_0x45bbdc + 1 < _0x39f760.length && !_0x37725f[_0x45bbdc + 1]) {
        _0x45bbdc++;
      }
      _0x774513.push({
        from: _0x29eb69[_0x5ef16b].from,
        to: _0x29eb69[_0x45bbdc].to,
        tokens: _0x45bbdc - _0x5ef16b + 1,
      });
      _0x5ef16b = _0x45bbdc;
    } else {
      _0x5b5e48.log(
        "[AudioCapture] stop for capture #" +
          _0x4d5fd6 +
          " ignored (current #" +
          this.captureEpoch +
          ")",
      );
      return;
    }
  }
  if (_0x19f43b < 0) {
    return {
      tokens: _0x39f760.length,
      anchored: _0x4ac9ea,
      runs: _0x774513,
    };
  }
  const _0xe28fdf = _0x2490e9[_0x19f43b];
  return {
    tokens: _0x39f760.length,
    anchored: _0x4ac9ea,
    runs: _0x774513,
    first: {
      line: _0xe28fdf,
      lead: _0x19f43b - _0x414b70[_0xe28fdf],
    },
  };
}
