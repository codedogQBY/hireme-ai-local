import { VAD_HANGOVER_FRAMES } from "./chunk_SAMPLE_RATE.js";
import { SELF_THRESHOLD } from "./chunk_SELF_THRESHOLD.js";
import { FRAME, VAD_NOISE_RATIO } from "./chunk_MIN_EMBEDDINGS.js";
import { INHERIT_GAP_MS } from "./chunk_INHERIT_GAP_MS.js";
export const OWN_VOICE_MIC_ABS_RMS = 0.01;
export const OWN_VOICE_REF_MIC_ABS_RMS = 0.005;
const FLOOR_DB = -80;
export const EDGE_PAD = 10;
export const MIN_GAIN_FRAMES = 10;
export function frameDb(_0x19d0ff) {
  const _0x4dc5a1 = Math.floor(_0x19d0ff.length / FRAME);
  const _0x5563bd = new Float64Array(_0x4dc5a1);
  for (let _0x3e5713 = 0; _0x3e5713 < _0x4dc5a1; _0x3e5713++) {
    let _0x3b7eb5 = 0;
    for (
      let _0x31ec5f = _0x3e5713 * FRAME;
      _0x31ec5f < (_0x3e5713 + 1) * FRAME;
      _0x31ec5f++
    ) {
      _0x3b7eb5 += _0x19d0ff[_0x31ec5f] * _0x19d0ff[_0x31ec5f];
    }
    const _0x315058 = Math.sqrt(_0x3b7eb5 / FRAME);
    _0x5563bd[_0x3e5713] =
      _0x315058 <= 0.0001
        ? FLOOR_DB
        : Math.max(FLOOR_DB, Math.log10(_0x315058) * 20);
  }
  return _0x5563bd;
}
export function micVoiced(_0x2ce0a5, _0x5008bf) {
  const _0x4a74ed = _0x2ce0a5.length;
  const _0x33d57c = new Uint8Array(_0x4a74ed);
  if (_0x4a74ed === 0) {
    return _0x33d57c;
  }
  const _0x7b8432 = Float64Array.from(_0x2ce0a5).sort();
  const _0x2227e4 =
    10 **
    (_0x7b8432[Math.min(Math.trunc(_0x4a74ed * 0.1), _0x4a74ed - 1)] / 20);
  const _0x11d03c =
    Math.log10(
      Math.max(_0x5008bf, Math.min(_0x2227e4 * VAD_NOISE_RATIO, _0x5008bf * 4)),
    ) * 20;
  let _0x5deccc = 0;
  for (let _0x31e16a = 0; _0x31e16a < _0x4a74ed; _0x31e16a++) {
    if (_0x2ce0a5[_0x31e16a] > _0x11d03c) {
      _0x33d57c[_0x31e16a] = 1;
      _0x5deccc = VAD_HANGOVER_FRAMES;
    } else if (_0x5deccc > 0) {
      if (true) {
        _0x33d57c[_0x31e16a] = 1;
        _0x5deccc--;
      } else {
        _0x59813d("engine", "no measurement", {
          loadMs: _0x427150,
        });
        return;
      }
    }
  }
  return _0x33d57c;
}
export function coreFrames(_0x3fa1c8, _0x40b72a) {
  const _0x22b116 = _0x3fa1c8.length;
  const _0x3f63c0 = new Uint8Array(_0x22b116);
  if (_0x22b116 === 0) {
    return _0x3f63c0;
  }
  const _0x10466d = Float64Array.from(_0x3fa1c8).sort();
  const _0x1d6fa9 =
    10 **
    (_0x10466d[Math.min(Math.trunc(_0x22b116 * 0.1), _0x22b116 - 1)] / 20);
  const _0x44d7a7 =
    Math.log10(
      Math.max(_0x40b72a, Math.min(_0x1d6fa9 * VAD_NOISE_RATIO, _0x40b72a * 4)),
    ) * 20;
  for (let _0x29fcc6 = 0; _0x29fcc6 < _0x22b116; _0x29fcc6++) {
    _0x3f63c0[_0x29fcc6] = _0x3fa1c8[_0x29fcc6] > _0x44d7a7 ? 1 : 0;
  }
  return _0x3f63c0;
}
export function isSelfScore(_0x5d8c15) {
  return _0x5d8c15 !== null && _0x5d8c15 >= SELF_THRESHOLD;
}
export class Labeler {
  prev = null;
  prevEndMs = 0;
  reset() {
    this.prev = null;
    this.prevEndMs = 0;
  }
  inherit(_0x40ef9e) {
    if (this.prev !== null && _0x40ef9e - this.prevEndMs < INHERIT_GAP_MS) {
      return this.prev;
    } else {
      return null;
    }
  }
  set(_0x486a09, _0x5dea16) {
    this.prev = _0x486a09;
    this.prevEndMs = _0x5dea16;
  }
  override(_0xe27613, _0x507aa1) {
    if (_0x507aa1 >= this.prevEndMs) {
      this.set(_0xe27613, _0x507aa1);
    }
  }
}
