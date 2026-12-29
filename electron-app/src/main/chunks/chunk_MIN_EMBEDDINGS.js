import { SAMPLE_RATE, VAD_HANGOVER_FRAMES, rms } from "./chunk_SAMPLE_RATE.js";
export const MIN_EMBEDDINGS = 3;
export const VAD_FRAME_MS = 20;
export const VAD_ABS_RMS = 0.01;
export const VAD_NOISE_RATIO = 3;
export function pcm16ToFloat(_0x478472) {
  const _0x56b3b0 = new Float32Array(_0x478472.length);
  for (let _0x729c3d = 0; _0x729c3d < _0x478472.length; _0x729c3d++) {
    _0x56b3b0[_0x729c3d] = _0x478472[_0x729c3d] / 32768;
  }
  return _0x56b3b0;
}
const frameSize = (_0x4ad78e) => Math.trunc((_0x4ad78e * VAD_FRAME_MS) / 1000);
export function voicedFrames(_0x592423, _0x3c81e4 = SAMPLE_RATE) {
  const _0x8aaccd = frameSize(_0x3c81e4);
  const _0x1d94b7 = Math.floor(_0x592423.length / _0x8aaccd);
  if (_0x1d94b7 === 0) {
    return new Uint8Array(0);
  }
  const _0xfa213d = new Float64Array(_0x1d94b7);
  for (let _0x1f3958 = 0; _0x1f3958 < _0x1d94b7; _0x1f3958++) {
    _0xfa213d[_0x1f3958] = rms(
      _0x592423,
      _0x1f3958 * _0x8aaccd,
      (_0x1f3958 + 1) * _0x8aaccd,
    );
  }
  const _0x16a1ff = Float64Array.from(_0xfa213d).sort();
  const _0x349a59 =
    _0x16a1ff[Math.min(Math.trunc(_0x1d94b7 * 0.1), _0x1d94b7 - 1)];
  const _0x1c9cac = Math.max(
    VAD_ABS_RMS,
    Math.min(_0x349a59 * VAD_NOISE_RATIO, VAD_ABS_RMS * 4),
  );
  const _0x3a93e1 = new Uint8Array(_0x1d94b7);
  let _0x348f34 = 0;
  for (let _0x91b001 = 0; _0x91b001 < _0x1d94b7; _0x91b001++) {
    if (_0xfa213d[_0x91b001] > _0x1c9cac) {
      _0x3a93e1[_0x91b001] = 1;
      _0x348f34 = VAD_HANGOVER_FRAMES;
    } else if (_0x348f34 > 0) {
      _0x3a93e1[_0x91b001] = 1;
      _0x348f34--;
    }
  }
  return _0x3a93e1;
}
export function voicedSeconds(_0x4fe983, _0x2e107a = SAMPLE_RATE) {
  const _0x57a0f4 = voicedFrames(_0x4fe983, _0x2e107a);
  let _0x131f7b = 0;
  for (let _0x546721 = 0; _0x546721 < _0x57a0f4.length; _0x546721++) {
    _0x131f7b += _0x57a0f4[_0x546721];
  }
  return (_0x131f7b * VAD_FRAME_MS) / 1000;
}
export function dropSilence(_0x3a9e7e, _0x54a076 = SAMPLE_RATE) {
  const _0x4633e6 = frameSize(_0x54a076);
  const _0x9126b4 = voicedFrames(_0x3a9e7e, _0x54a076);
  let _0x547fe1 = 0;
  for (let _0x263ae2 = 0; _0x263ae2 < _0x9126b4.length; _0x263ae2++) {
    _0x547fe1 += _0x9126b4[_0x263ae2];
  }
  const _0x9cd6b6 = new Float32Array(_0x547fe1 * _0x4633e6);
  let _0x5334a8 = 0;
  for (let _0xedc742 = 0; _0xedc742 < _0x9126b4.length; _0xedc742++) {
    if (_0x9126b4[_0xedc742]) {
      _0x9cd6b6.set(
        _0x3a9e7e.subarray(_0xedc742 * _0x4633e6, (_0xedc742 + 1) * _0x4633e6),
        _0x5334a8,
      );
      _0x5334a8 += _0x4633e6;
    }
  }
  return _0x9cd6b6;
}
export function levelDb(_0x1dfcc6) {
  const _0x105be4 = rms(_0x1dfcc6);
  if (_0x105be4 <= 0.00001) {
    return -100;
  } else {
    return Math.log10(_0x105be4) * 20;
  }
}
export const FRAME = Math.trunc((SAMPLE_RATE * VAD_FRAME_MS) / 1000);
