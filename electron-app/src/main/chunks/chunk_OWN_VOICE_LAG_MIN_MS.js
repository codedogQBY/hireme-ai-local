import { VAD_HANGOVER_FRAMES } from "./chunk_SAMPLE_RATE.js";
import {
  VAD_ABS_RMS,
  VAD_FRAME_MS,
  voicedFrames,
} from "./chunk_MIN_EMBEDDINGS.js";
import {
  EDGE_PAD,
  MIN_GAIN_FRAMES,
  OWN_VOICE_MIC_ABS_RMS,
  OWN_VOICE_REF_MIC_ABS_RMS,
  coreFrames,
  frameDb,
  micVoiced,
} from "./chunk_OWN_VOICE_MIC_ABS_RMS.js";
export const OWN_VOICE_LAG_MIN_MS = -300;
export const OWN_VOICE_LAG_MAX_MS = 1200;
const OWN_VOICE_TOL_MS = 40;
const OWN_VOICE_EDGE_SEC = 1;
const OWN_VOICE_EDGE_TIGHT_SEC = 0.3;
const OWN_VOICE_LEVEL_SLACK_DB = 6;
const OWN_VOICE_LEVEL_DECAY_DB = 3;
const OWN_VOICE_REF_MAX_SHARE = 0.2;
export const OWN_VOICE_MIC_GAP_MS = 300;
export const MIXED_HEAD_SEC = 2.5;
export function micHeard(_0x105c4b) {
  return _0x105c4b.heardShare >= OWN_VOICE_REF_MAX_SHARE;
}
export function micVoiceFrames(_0x59f42b) {
  return coreFrames(frameDb(_0x59f42b), OWN_VOICE_MIC_ABS_RMS);
}
export function micVoiceSec(_0x2418fe) {
  const _0x237a63 = micVoiceFrames(_0x2418fe);
  let _0x1bfb72 = 0;
  for (let _0x3e93f9 = 0; _0x3e93f9 < _0x237a63.length; _0x3e93f9++) {
    _0x1bfb72 += _0x237a63[_0x3e93f9];
  }
  return (_0x1bfb72 * VAD_FRAME_MS) / 1000;
}
function dilate(_0x50cc49, _0x35c9a3) {
  const _0x202867 = new Uint8Array(_0x50cc49.length);
  for (let _0x59b301 = 0; _0x59b301 < _0x50cc49.length; _0x59b301++) {
    if (!_0x50cc49[_0x59b301]) {
      continue;
    }
    for (
      let _0x3896a7 = Math.max(0, _0x59b301 - _0x35c9a3);
      _0x3896a7 <= Math.min(_0x50cc49.length - 1, _0x59b301 + _0x35c9a3);
      _0x3896a7++
    ) {
      _0x202867[_0x3896a7] = 1;
    }
  }
  return _0x202867;
}
export function micEcho(_0x43d10a, _0xce6364, _0x3c26b3, _0x439aaf) {
  const _0x48bcc6 = frameDb(_0x43d10a);
  const _0x34783a = _0x48bcc6.length;
  if (_0x34783a === 0) {
    return null;
  }
  const _0x30220b = voicedFrames(_0x43d10a);
  let _0x307eb4 = 0;
  for (let _0x22c3cb = 0; _0x22c3cb < _0x34783a; _0x22c3cb++) {
    _0x307eb4 += _0x30220b[_0x22c3cb];
  }
  if (_0x307eb4 === 0) {
    return null;
  }
  const _0x5b2fc3 = frameDb(_0x3c26b3);
  const _0x4e5f63 = _0x5b2fc3.length;
  const _0x16b655 = _0xce6364 + _0x34783a * VAD_FRAME_MS;
  const _0x191f9c = _0x439aaf + _0x4e5f63 * VAD_FRAME_MS;
  const _0x29ea24 = Math.ceil(
    Math.max(OWN_VOICE_LAG_MIN_MS, _0x16b655 - _0x191f9c) / VAD_FRAME_MS,
  );
  const _0x37f0f2 = Math.floor(
    Math.min(OWN_VOICE_LAG_MAX_MS, _0xce6364 - _0x439aaf) / VAD_FRAME_MS,
  );
  if (_0x29ea24 > _0x37f0f2) {
    return null;
  }
  const _0x2c3ffa = Math.round((_0xce6364 - _0x439aaf) / VAD_FRAME_MS);
  let _0x1bc62e = 0;
  for (let _0x2eb7cc = 0; _0x2eb7cc < _0x34783a; _0x2eb7cc++) {
    _0x1bc62e += _0x48bcc6[_0x2eb7cc];
  }
  _0x1bc62e /= _0x34783a;
  let _0x51f438 = 0;
  for (let _0x4eef05 = 0; _0x4eef05 < _0x34783a; _0x4eef05++) {
    _0x51f438 += (_0x48bcc6[_0x4eef05] - _0x1bc62e) ** 2;
  }
  let _0x3b68af = _0x29ea24;
  let _0x1b0e2d = -2;
  for (let _0x44c204 = _0x29ea24; _0x44c204 <= _0x37f0f2; _0x44c204++) {
    const _0x4b1ed3 = _0x2c3ffa - _0x44c204;
    if (_0x4b1ed3 < 0 || _0x4b1ed3 + _0x34783a > _0x4e5f63) {
      continue;
    }
    let _0x583ac0 = 0;
    for (let _0x15d285 = 0; _0x15d285 < _0x34783a; _0x15d285++) {
      _0x583ac0 += _0x5b2fc3[_0x4b1ed3 + _0x15d285];
    }
    _0x583ac0 /= _0x34783a;
    let _0x50a5dd = 0;
    let _0x258ae7 = 0;
    for (let _0x4d01ce = 0; _0x4d01ce < _0x34783a; _0x4d01ce++) {
      const _0x33a1ab = _0x5b2fc3[_0x4b1ed3 + _0x4d01ce] - _0x583ac0;
      _0x50a5dd += (_0x48bcc6[_0x4d01ce] - _0x1bc62e) * _0x33a1ab;
      _0x258ae7 += _0x33a1ab * _0x33a1ab;
    }
    const _0xee2dce =
      _0x51f438 > 0 && _0x258ae7 > 0
        ? _0x50a5dd / Math.sqrt(_0x51f438 * _0x258ae7)
        : 0;
    if (_0xee2dce > _0x1b0e2d) {
      _0x1b0e2d = _0xee2dce;
      _0x3b68af = _0x44c204;
    }
  }
  if (_0x1b0e2d < -1) {
    return null;
  }
  const _0x391c48 = Math.round(OWN_VOICE_TOL_MS / VAD_FRAME_MS);
  const _0x2a049a = dilate(
    micVoiced(_0x5b2fc3, OWN_VOICE_MIC_ABS_RMS),
    _0x391c48,
  );
  const _0x85c912 = dilate(
    micVoiced(_0x5b2fc3, OWN_VOICE_REF_MIC_ABS_RMS),
    _0x391c48,
  );
  const _0x5cbe15 = _0x2c3ffa - _0x3b68af;
  let _0x4bd952 = 0;
  let _0x1b69c9 = 0;
  let _0x3cfb5e = -1;
  let _0x450699 = -1;
  const _0x14d7fa = [];
  for (let _0x2ef667 = 0; _0x2ef667 < _0x34783a; _0x2ef667++) {
    if (!_0x30220b[_0x2ef667]) {
      continue;
    }
    if (_0x3cfb5e < 0) {
      _0x3cfb5e = _0x2ef667;
    }
    _0x450699 = _0x2ef667;
    _0x14d7fa.push(_0x2ef667);
    if (!_0x2a049a[_0x5cbe15 + _0x2ef667]) {
      _0x4bd952++;
    }
    if (_0x85c912[_0x5cbe15 + _0x2ef667]) {
      _0x1b69c9++;
    }
  }
  const _0x1cdb38 = Math.max(
    2,
    Math.round((OWN_VOICE_EDGE_SEC * 1000) / VAD_FRAME_MS),
  );
  const _0x58fc8f = Math.max(
    2,
    Math.round((OWN_VOICE_EDGE_TIGHT_SEC * 1000) / VAD_FRAME_MS),
  );
  const _0x203bbb = (_0x2676e2, _0x246ce3) => {
    let _0x9f27d7 = -1;
    for (let _0x414257 = -_0x391c48; _0x414257 <= _0x391c48; _0x414257++) {
      if (
        _0x5cbe15 + _0x414257 + _0x2676e2 < 0 ||
        _0x5cbe15 + _0x414257 + _0x246ce3 > _0x4e5f63
      ) {
        continue;
      }
      _0x9f27d7 = Math.max(
        _0x9f27d7,
        pearson(
          _0x48bcc6,
          _0x2676e2,
          _0x246ce3,
          _0x5b2fc3,
          _0x5cbe15 + _0x414257,
        ),
      );
    }
    return _0x9f27d7;
  };
  const _0x13e230 = Math.min(
    _0x203bbb(
      Math.max(0, _0x3cfb5e - EDGE_PAD),
      Math.min(_0x450699 + 1, _0x3cfb5e + _0x1cdb38),
    ),
    _0x203bbb(
      Math.max(_0x3cfb5e, _0x450699 + 1 - _0x1cdb38),
      Math.min(_0x34783a, _0x450699 + 1 + EDGE_PAD),
    ),
  );
  const _0x396412 = Math.min(_0x58fc8f, _0x14d7fa.length);
  const _0x3035bf = Math.min(
    _0x203bbb(
      Math.max(0, _0x3cfb5e - VAD_HANGOVER_FRAMES),
      _0x14d7fa[_0x396412 - 1] + 1,
    ),
    _0x203bbb(_0x14d7fa[_0x14d7fa.length - _0x396412], _0x450699 + 1),
  );
  let _0x3d988a = 0;
  let _0x39aafc = 0;
  for (let _0xe518e2 = 0; _0xe518e2 < _0x396412; _0xe518e2++) {
    if (!_0x2a049a[_0x5cbe15 + _0x14d7fa[_0xe518e2]]) {
      _0x3d988a++;
    }
    if (!_0x2a049a[_0x5cbe15 + _0x14d7fa[_0x14d7fa.length - 1 - _0xe518e2]]) {
      _0x39aafc++;
    }
  }
  const _0x3b0bf3 = coreFrames(_0x48bcc6, VAD_ABS_RMS);
  const _0x402cff = coreFrames(_0x5b2fc3, OWN_VOICE_MIC_ABS_RMS);
  const _0x5351bf = new Float64Array(_0x4e5f63);
  for (let _0x3ea08b = 0; _0x3ea08b < _0x4e5f63; _0x3ea08b++) {
    _0x5351bf[_0x3ea08b] =
      _0x3ea08b > 0
        ? Math.max(
            _0x5b2fc3[_0x3ea08b],
            _0x5351bf[_0x3ea08b - 1] - OWN_VOICE_LEVEL_DECAY_DB,
          )
        : _0x5b2fc3[_0x3ea08b];
  }
  const _0x3360f8 = [];
  for (let _0x490c03 = 0; _0x490c03 < _0x34783a; _0x490c03++) {
    if (_0x3b0bf3[_0x490c03] && _0x402cff[_0x5cbe15 + _0x490c03]) {
      _0x3360f8.push(_0x48bcc6[_0x490c03] - _0x5b2fc3[_0x5cbe15 + _0x490c03]);
    }
  }
  let _0x49a2c8 = 0;
  if (_0x3360f8.length < MIN_GAIN_FRAMES) {
    for (let _0x22c535 = 0; _0x22c535 < _0x34783a; _0x22c535++) {
      if (_0x3b0bf3[_0x22c535]) {
        _0x49a2c8++;
      }
    }
  } else {
    _0x3360f8.sort((_0xa9a889, _0x1b6879) => _0xa9a889 - _0x1b6879);
    const _0x5aec36 = _0x3360f8[Math.trunc(_0x3360f8.length / 2)];
    for (let _0x18bd2f = 0; _0x18bd2f < _0x34783a; _0x18bd2f++) {
      if (!_0x3b0bf3[_0x18bd2f]) {
        continue;
      }
      let _0x317023 = -Infinity;
      for (let _0x11a409 = -_0x391c48; _0x11a409 <= _0x391c48; _0x11a409++) {
        if (
          _0x5cbe15 + _0x18bd2f + _0x11a409 >= 0 &&
          _0x5cbe15 + _0x18bd2f + _0x11a409 < _0x4e5f63
        ) {
          _0x317023 = Math.max(
            _0x317023,
            _0x5351bf[_0x5cbe15 + _0x18bd2f + _0x11a409],
          );
        }
      }
      if (
        _0x48bcc6[_0x18bd2f] >
        _0x317023 + _0x5aec36 + OWN_VOICE_LEVEL_SLACK_DB
      ) {
        _0x49a2c8++;
      }
    }
  }
  return {
    unpredictedSec: (_0x49a2c8 * VAD_FRAME_MS) / 1000,
    lagMs: _0x3b68af * VAD_FRAME_MS,
    corr: round3(_0x1b0e2d),
    voicedSec: (_0x307eb4 * VAD_FRAME_MS) / 1000,
    unexplainedSec: (_0x4bd952 * VAD_FRAME_MS) / 1000,
    heardShare: round3(_0x1b69c9 / _0x307eb4),
    edgeCorr: round3(_0x13e230),
    tightCorr: round3(_0x3035bf),
    edgeUnexplainedSec: (Math.max(_0x3d988a, _0x39aafc) * VAD_FRAME_MS) / 1000,
  };
}
function pearson(_0xc5f87a, _0x40ed92, _0x2bc23d, _0x1704ff, _0x332315) {
  const _0x375621 = _0x2bc23d - _0x40ed92;
  if (_0x375621 < 2) {
    return 0;
  }
  let _0x1b0e3e = 0;
  let _0x474045 = 0;
  for (let _0x5c6c19 = 0; _0x5c6c19 < _0x375621; _0x5c6c19++) {
    _0x1b0e3e += _0xc5f87a[_0x40ed92 + _0x5c6c19];
    _0x474045 += _0x1704ff[_0x332315 + _0x40ed92 + _0x5c6c19];
  }
  _0x1b0e3e /= _0x375621;
  _0x474045 /= _0x375621;
  let _0x264b42 = 0;
  let _0x49474c = 0;
  let _0x9e86cf = 0;
  for (let _0x1568af = 0; _0x1568af < _0x375621; _0x1568af++) {
    const _0x4ed2da = _0xc5f87a[_0x40ed92 + _0x1568af] - _0x1b0e3e;
    const _0x561e6c = _0x1704ff[_0x332315 + _0x40ed92 + _0x1568af] - _0x474045;
    _0x264b42 += _0x4ed2da * _0x561e6c;
    _0x49474c += _0x4ed2da * _0x4ed2da;
    _0x9e86cf += _0x561e6c * _0x561e6c;
  }
  if (_0x49474c > 0 && _0x9e86cf > 0) {
    return _0x264b42 / Math.sqrt(_0x49474c * _0x9e86cf);
  } else {
    return 0;
  }
}
const round3 = (_0x4c0e62) => Math.round(_0x4c0e62 * 1000) / 1000;
