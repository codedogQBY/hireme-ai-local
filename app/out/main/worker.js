"use strict";

const worker_threads = require("worker_threads");
const fs = require("fs");
const url = require("url");
const ort = require("onnxruntime-web");
function _interopNamespaceDefault(_0x48dae0) {
  const _0x3baa5c = Object.create(null, {
    [Symbol.toStringTag]: {
      value: "Module"
    }
  });
  if (_0x48dae0) {
    for (const _0x253001 in _0x48dae0) {
      if (_0x253001 !== "default") {
        const _0x3e01dd = Object.getOwnPropertyDescriptor(_0x48dae0, _0x253001);
        Object.defineProperty(_0x3baa5c, _0x253001, _0x3e01dd.get ? _0x3e01dd : {
          enumerable: true,
          get: () => _0x48dae0[_0x253001]
        });
      }
    }
  }
  _0x3baa5c.default = _0x48dae0;
  return Object.freeze(_0x3baa5c);
}
const ort__namespace = _interopNamespaceDefault(ort);
const SR = 16000;
const FRAME_LEN = 400;
const FRAME_SHIFT = 160;
const PADDED = 512;
const NUM_BINS = 80;
const LOW_FREQ = 20;
const HIGH_FREQ = SR / 2 - 400;
const PREEMPH = 0.97;
const FLT_EPSILON = 1.1920928955078125e-7;
const FBANK_DIM = NUM_BINS;
function numFrames(_0x630f69) {
  return Math.floor((_0x630f69 + FRAME_SHIFT / 2) / FRAME_SHIFT);
}
const melScale = _0x485c13 => Math.log(1 + _0x485c13 / 700) * 1127;
let povey = null;
let melBanks = null;
let twRe = null;
let twIm = null;
let bitrev = null;
function init$1() {
  if (povey) {
    return;
  }
  povey = new Float64Array(FRAME_LEN);
  const _0xe46a1 = Math.PI * 2 / (FRAME_LEN - 1);
  for (let _0x3f2598 = 0; _0x3f2598 < FRAME_LEN; _0x3f2598++) {
    povey[_0x3f2598] = Math.pow(0.5 - Math.cos(_0xe46a1 * _0x3f2598) * 0.5, 0.85);
  }
  const _0x45a1b3 = PADDED / 2;
  const _0xdca483 = SR / PADDED;
  const _0xb33e04 = melScale(LOW_FREQ);
  const _0x2912bf = melScale(HIGH_FREQ);
  const _0x58f7e3 = (_0x2912bf - _0xb33e04) / (NUM_BINS + 1);
  melBanks = [];
  for (let _0x84c9e8 = 0; _0x84c9e8 < NUM_BINS; _0x84c9e8++) {
    const _0x9dde2c = _0xb33e04 + _0x84c9e8 * _0x58f7e3;
    const _0x477b08 = _0xb33e04 + (_0x84c9e8 + 1) * _0x58f7e3;
    const _0x1f3cb8 = _0xb33e04 + (_0x84c9e8 + 2) * _0x58f7e3;
    const _0xfbfd03 = new Float64Array(_0x45a1b3);
    let _0x181839 = -1;
    let _0x4d5e90 = -1;
    for (let _0x11ebe3 = 0; _0x11ebe3 < _0x45a1b3; _0x11ebe3++) {
      const _0x4dc31f = melScale(_0xdca483 * _0x11ebe3);
      if (_0x4dc31f > _0x9dde2c && _0x4dc31f < _0x1f3cb8) {
        _0xfbfd03[_0x11ebe3] = _0x4dc31f <= _0x477b08 ? (_0x4dc31f - _0x9dde2c) / (_0x477b08 - _0x9dde2c) : (_0x1f3cb8 - _0x4dc31f) / (_0x1f3cb8 - _0x477b08);
        if (_0x181839 < 0) {
          _0x181839 = _0x11ebe3;
        }
        _0x4d5e90 = _0x11ebe3;
      }
    }
    melBanks.push(_0x181839 < 0 ? {
      offset: 0,
      weights: new Float64Array(0)
    } : {
      offset: _0x181839,
      weights: _0xfbfd03.slice(_0x181839, _0x4d5e90 + 1)
    });
  }
  twRe = new Float64Array(PADDED / 2);
  twIm = new Float64Array(PADDED / 2);
  for (let _0x4b8fdf = 0; _0x4b8fdf < PADDED / 2; _0x4b8fdf++) {
    twRe[_0x4b8fdf] = Math.cos(Math.PI * -2 * _0x4b8fdf / PADDED);
    twIm[_0x4b8fdf] = Math.sin(Math.PI * -2 * _0x4b8fdf / PADDED);
  }
  bitrev = new Uint16Array(PADDED);
  const _0x1d53f4 = Math.log2(PADDED);
  for (let _0x5f0a92 = 0; _0x5f0a92 < PADDED; _0x5f0a92++) {
    let _0x4281ad = 0;
    for (let _0x3ff6f4 = 0; _0x3ff6f4 < _0x1d53f4; _0x3ff6f4++) {
      _0x4281ad |= (_0x5f0a92 >> _0x3ff6f4 & 1) << _0x1d53f4 - 1 - _0x3ff6f4;
    }
    bitrev[_0x5f0a92] = _0x4281ad;
  }
}
function fft(_0x4bd58e, _0x7ceacd) {
  const _0x334ef0 = PADDED;
  const _0x580e11 = bitrev;
  for (let _0x5f1f05 = 0; _0x5f1f05 < _0x334ef0; _0x5f1f05++) {
    const _0x31b72b = _0x580e11[_0x5f1f05];
    if (_0x31b72b > _0x5f1f05) {
      let _0x4d741c = _0x4bd58e[_0x5f1f05];
      _0x4bd58e[_0x5f1f05] = _0x4bd58e[_0x31b72b];
      _0x4bd58e[_0x31b72b] = _0x4d741c;
      _0x4d741c = _0x7ceacd[_0x5f1f05];
      _0x7ceacd[_0x5f1f05] = _0x7ceacd[_0x31b72b];
      _0x7ceacd[_0x31b72b] = _0x4d741c;
    }
  }
  for (let _0x3f4f4a = 2; _0x3f4f4a <= _0x334ef0; _0x3f4f4a <<= 1) {
    const _0x216508 = _0x3f4f4a >> 1;
    const _0x316d0f = _0x334ef0 / _0x3f4f4a;
    for (let _0x631e7 = 0; _0x631e7 < _0x334ef0; _0x631e7 += _0x3f4f4a) {
      for (let _0x4631a4 = 0; _0x4631a4 < _0x216508; _0x4631a4++) {
        const _0x1b5b72 = twRe[_0x4631a4 * _0x316d0f];
        const _0x36dbad = twIm[_0x4631a4 * _0x316d0f];
        const _0x306ce6 = _0x631e7 + _0x4631a4;
        const _0x13c081 = _0x306ce6 + _0x216508;
        const _0x2c727f = _0x4bd58e[_0x13c081] * _0x1b5b72 - _0x7ceacd[_0x13c081] * _0x36dbad;
        const _0x5af540 = _0x4bd58e[_0x13c081] * _0x36dbad + _0x7ceacd[_0x13c081] * _0x1b5b72;
        _0x4bd58e[_0x13c081] = _0x4bd58e[_0x306ce6] - _0x2c727f;
        _0x7ceacd[_0x13c081] = _0x7ceacd[_0x306ce6] - _0x5af540;
        _0x4bd58e[_0x306ce6] += _0x2c727f;
        _0x7ceacd[_0x306ce6] += _0x5af540;
      }
    }
  }
}
function computeFbankRaw(_0x189e82) {
  init$1();
  const _0x1c905f = _0x189e82.length;
  const _0x1b414c = _0x1c905f === 0 ? 0 : numFrames(_0x1c905f);
  const _0x2dfa24 = new Float32Array(_0x1b414c * NUM_BINS);
  const _0x42a242 = new Float64Array(FRAME_LEN);
  const _0x13876f = new Float64Array(PADDED);
  const _0x193132 = new Float64Array(PADDED);
  const _0x1c0e34 = new Float64Array(PADDED / 2 + 1);
  const _0x2ba7ae = melBanks;
  const _0xab1a2e = povey;
  for (let _0x482e22 = 0; _0x482e22 < _0x1b414c; _0x482e22++) {
    const _0x2feab8 = _0x482e22 * FRAME_SHIFT + FRAME_SHIFT / 2 - FRAME_LEN / 2;
    let _0x506963 = 0;
    for (let _0x4711a1 = 0; _0x4711a1 < FRAME_LEN; _0x4711a1++) {
      let _0x163722 = _0x2feab8 + _0x4711a1;
      while (_0x163722 < 0 || _0x163722 >= _0x1c905f) {
        _0x163722 = _0x163722 < 0 ? -_0x163722 - 1 : _0x1c905f * 2 - 1 - _0x163722;
      }
      _0x42a242[_0x4711a1] = _0x189e82[_0x163722];
      _0x506963 += _0x42a242[_0x4711a1];
    }
    _0x506963 /= FRAME_LEN;
    for (let _0x3fd424 = 0; _0x3fd424 < FRAME_LEN; _0x3fd424++) {
      _0x42a242[_0x3fd424] -= _0x506963;
    }
    for (let _0x23d3f1 = FRAME_LEN - 1; _0x23d3f1 > 0; _0x23d3f1--) {
      _0x42a242[_0x23d3f1] -= PREEMPH * _0x42a242[_0x23d3f1 - 1];
    }
    _0x42a242[0] -= PREEMPH * _0x42a242[0];
    for (let _0x49b71a = 0; _0x49b71a < FRAME_LEN; _0x49b71a++) {
      _0x13876f[_0x49b71a] = _0x42a242[_0x49b71a] * _0xab1a2e[_0x49b71a];
    }
    _0x13876f.fill(0, FRAME_LEN);
    _0x193132.fill(0);
    fft(_0x13876f, _0x193132);
    for (let _0x3ee478 = 0; _0x3ee478 <= PADDED / 2; _0x3ee478++) {
      _0x1c0e34[_0x3ee478] = _0x13876f[_0x3ee478] * _0x13876f[_0x3ee478] + _0x193132[_0x3ee478] * _0x193132[_0x3ee478];
    }
    const _0x405d00 = _0x482e22 * NUM_BINS;
    for (let _0x5a7619 = 0; _0x5a7619 < NUM_BINS; _0x5a7619++) {
      const {
        offset: _0x4944a2,
        weights: _0x534798
      } = _0x2ba7ae[_0x5a7619];
      let _0x1a676c = 0;
      for (let _0x4df960 = 0; _0x4df960 < _0x534798.length; _0x4df960++) {
        _0x1a676c += _0x534798[_0x4df960] * _0x1c0e34[_0x4944a2 + _0x4df960];
      }
      _0x2dfa24[_0x405d00 + _0x5a7619] = Math.log(Math.max(_0x1a676c, FLT_EPSILON));
    }
  }
  return {
    data: _0x2dfa24,
    frames: _0x1b414c
  };
}
function subtractGlobalMean(_0xf8a4eb, _0x4bd5c2, _0x407d03 = NUM_BINS) {
  if (_0x4bd5c2 === 0) {
    return;
  }
  const _0xae1b82 = new Float64Array(_0x407d03);
  for (let _0x2a4785 = 0; _0x2a4785 < _0x4bd5c2; _0x2a4785++) {
    for (let _0x3f43c8 = 0; _0x3f43c8 < _0x407d03; _0x3f43c8++) {
      _0xae1b82[_0x3f43c8] += _0xf8a4eb[_0x2a4785 * _0x407d03 + _0x3f43c8];
    }
  }
  for (let _0x531daf = 0; _0x531daf < _0x407d03; _0x531daf++) {
    _0xae1b82[_0x531daf] /= _0x4bd5c2;
  }
  for (let _0x225155 = 0; _0x225155 < _0x4bd5c2; _0x225155++) {
    for (let _0x4aa378 = 0; _0x4aa378 < _0x407d03; _0x4aa378++) {
      _0xf8a4eb[_0x225155 * _0x407d03 + _0x4aa378] -= _0xae1b82[_0x4aa378];
    }
  }
}
function computeFeatures(_0x382ab8) {
  const _0x242dbc = computeFbankRaw(_0x382ab8);
  subtractGlobalMean(_0x242dbc.data, _0x242dbc.frames);
  return _0x242dbc;
}
const MIN_EMBED_SAMPLES = 8000;
const SPEAKER_EMBEDDING_DIM = 192;
function l2Normalize(_0x153dfd) {
  let _0xea3e5d = 0;
  for (let _0x3e06f1 = 0; _0x3e06f1 < _0x153dfd.length; _0x3e06f1++) {
    _0xea3e5d += _0x153dfd[_0x3e06f1] * _0x153dfd[_0x3e06f1];
  }
  const _0x368cfd = Math.sqrt(_0xea3e5d);
  const _0x4fc69d = new Array(_0x153dfd.length);
  for (let _0x1c724f = 0; _0x1c724f < _0x153dfd.length; _0x1c724f++) {
    _0x4fc69d[_0x1c724f] = _0x368cfd < 1e-12 ? _0x153dfd[_0x1c724f] : _0x153dfd[_0x1c724f] / _0x368cfd;
  }
  return _0x4fc69d;
}
const port = worker_threads.parentPort;
const init = worker_threads.workerData;
let session = null;
async function load() {
  const _0x173e7f = Date.now();
  ort__namespace.env.logLevel = "error";
  ort__namespace.env.wasm.numThreads = 1;
  ort__namespace.env.wasm.proxy = false;
  ort__namespace.env.wasm.wasmPaths = {
    mjs: url.pathToFileURL(init.wasmMjs).href,
    wasm: url.pathToFileURL(init.wasmBin).href
  };
  session = await ort__namespace.InferenceSession.create(fs.readFileSync(init.modelPath), {
    executionProviders: ["wasm"],
    graphOptimizationLevel: "all"
  });
  port.postMessage({
    op: "ready",
    ms: Date.now() - _0x173e7f
  });
}
async function embed(_0x3f5b59) {
  if (!session || _0x3f5b59.length < MIN_EMBED_SAMPLES) {
    return null;
  }
  const {
    data: _0x77cd71,
    frames: _0x366d58
  } = computeFeatures(_0x3f5b59);
  if (_0x366d58 === 0) {
    return null;
  }
  const _0x29a9c1 = new ort__namespace.Tensor("float32", _0x77cd71, [1, _0x366d58, FBANK_DIM]);
  let _0x47a983;
  try {
    _0x47a983 = await session.run({
      [session.inputNames[0]]: _0x29a9c1
    });
  } finally {
    _0x29a9c1.dispose?.();
  }
  const _0x259d73 = _0x47a983[session.outputNames[0]];
  try {
    const _0x5e86b9 = _0x259d73?.data;
    if (!_0x5e86b9 || _0x5e86b9.length !== SPEAKER_EMBEDDING_DIM) {
      return null;
    }
    for (let _0x264312 = 0; _0x264312 < _0x5e86b9.length; _0x264312++) {
      if (!Number.isFinite(_0x5e86b9[_0x264312])) {
        return null;
      }
    }
    return l2Normalize(_0x5e86b9);
  } finally {
    _0x259d73?.dispose?.();
  }
}
port.on("message", _0x3aa193 => {
  if (_0x3aa193?.op !== "embed") {
    return;
  }
  const _0x40e17d = Date.now();
  embed(_0x3aa193.pcm instanceof Float32Array ? _0x3aa193.pcm : new Float32Array(0)).then(_0x3c783c => port.postMessage({
    id: _0x3aa193.id,
    emb: _0x3c783c,
    ms: Date.now() - _0x40e17d
  })).catch(_0x500881 => port.postMessage({
    id: _0x3aa193.id,
    emb: null,
    ms: Date.now() - _0x40e17d,
    error: String(_0x500881?.message || _0x500881).slice(0, 300)
  }));
});
load().catch(_0x4bc669 => port.postMessage({
  op: "failed",
  error: String(_0x4bc669?.stack || _0x4bc669).slice(0, 500)
}));