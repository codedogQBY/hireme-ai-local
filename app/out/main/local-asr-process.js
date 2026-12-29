"use strict";

const os = require("os");
const fs = require("fs");
const path = require("path");
const SR = 16000;
const RING_SAMPLES = SR * 30;
const SLICE_SAMPLES = Math.round(SR * 0.32);
const LOSS_BACKOFF_SAMPLES = Math.round(SR * 0.5);
const PREROLL_SAMPLES = Math.round(SR * 0.2);
const MAX_CHUNKS = 4096;
const LAG_REPORT_MS = 200;
const DEAF_VOICED_SAMPLES = SR * 3;
const TOKEN_LAG_SAMPLES = Math.round(SR * 1.3);
const RULE3_S = 20;
const port = process.parentPort;
const post = _0x16c7d2 => port.postMessage(_0x16c7d2);
const parentPid0 = process.ppid;
if (parentPid0 > 1) {
  setInterval(() => {
    let _0x547e75 = true;
    try {
      process.kill(parentPid0, 0);
    } catch (_0x469d6f) {
      _0x547e75 = _0x469d6f?.code !== "ESRCH";
    }
    if (process.ppid === parentPid0 && _0x547e75) {
      return;
    }
    try {
      process.kill(process.pid, "SIGKILL");
    } catch {}
  }, 3000).unref();
}
let modelDir = "";
let numThreads = 1;
let rec = null;
let silenceSamples = Math.round(SR * 0.6);
const ring = new Int16Array(RING_SAMPLES);
let ringStart = 0;
let ringEnd = 0;
let chunks = [];
let decoding = false;
let epoch = 0;
let stream = null;
let streamBase = 0;
let fedToStream = 0;
let segOpen = false;
let segBegin = 0;
let segStart = 0;
let lastText = "";
let pumping = false;
let lastLagAt = 0;
let held = null;
let deafOnset = -1;
let deafVoiced = 0;
let deafLastVoiced = 0;
let deafFired = false;
let tokenFed = 0;
let restartFloor = 0;
let redecoded = 0;
function pickFile(_0x4e7f51, _0x1e4a50) {
  const _0x7f991e = fs.readdirSync(_0x4e7f51);
  const _0x1e6ab2 = new RegExp("^" + _0x1e4a50 + ".*\\.onnx$");
  const _0x43ed7f = _0x7f991e.filter(_0x1c8960 => _0x1e6ab2.test(_0x1c8960)).sort();
  const _0x12b0da = _0x43ed7f.find(_0x2d9244 => _0x2d9244.includes(".int8.")) || _0x43ed7f[0];
  if (!_0x12b0da) {
    throw new Error("no " + _0x1e4a50 + "*.onnx in the model directory");
  }
  return path.join(_0x4e7f51, _0x12b0da);
}
function createRecognizer(_0x1b457d) {
  const _0x32aebe = require("sherpa-onnx-node");
  const _0xa9e599 = path.join(modelDir, "tokens.txt");
  if (!fs.existsSync(_0xa9e599)) {
    throw new Error("no tokens.txt in the model directory");
  }
  return new _0x32aebe.OnlineRecognizer({
    featConfig: {
      sampleRate: SR,
      featureDim: 80
    },
    modelConfig: {
      transducer: {
        encoder: pickFile(modelDir, "encoder"),
        decoder: pickFile(modelDir, "decoder"),
        joiner: pickFile(modelDir, "joiner")
      },
      tokens: _0xa9e599,
      numThreads: numThreads,
      provider: "cpu",
      debug: 0
    },
    decodingMethod: "greedy_search",
    enableEndpoint: 1,
    rule2MinTrailingSilence: _0x1b457d / 1000,
    rule3MinUtteranceLength: RULE3_S
  });
}
function clean(_0x4cf123) {
  return (_0x4cf123 || "").trim().replace(/[A-Z]+/g, _0x4d36d4 => _0x4d36d4.toLowerCase());
}
function resetSession() {
  decoding = false;
  stream = null;
  segOpen = false;
  lastText = "";
  held = null;
  clearDeafWatch(0);
  restartFloor = 0;
  redecoded = 0;
  ringStart = 0;
  ringEnd = 0;
  chunks = [];
}
function onAudio(_0x933188, _0x21f59d, _0x3d2cf8) {
  const _0x1e16eb = _0x21f59d.length;
  if (_0x1e16eb === 0) {
    return;
  }
  if (_0x933188 !== ringEnd) {
    if (_0x933188 < ringEnd) {
      return;
    }
    ringStart = _0x933188;
    ringEnd = _0x933188;
    chunks = [];
    if (decoding && fedToStream < _0x933188) {
      fedToStream = _0x933188;
    }
  }
  let _0x590074 = 0;
  let _0xc7975 = _0x1e16eb;
  if (_0xc7975 > RING_SAMPLES) {
    _0x590074 = _0xc7975 - RING_SAMPLES;
    _0xc7975 = RING_SAMPLES;
  }
  const _0x4f8660 = (ringEnd + _0x590074) % RING_SAMPLES;
  const _0x2b43a4 = Math.min(_0xc7975, RING_SAMPLES - _0x4f8660);
  ring.set(_0x21f59d.subarray(_0x590074, _0x590074 + _0x2b43a4), _0x4f8660);
  if (_0xc7975 > _0x2b43a4) {
    ring.set(_0x21f59d.subarray(_0x590074 + _0x2b43a4, _0x590074 + _0xc7975), 0);
  }
  ringEnd += _0x1e16eb;
  ringStart = Math.max(ringStart, ringEnd - RING_SAMPLES);
  chunks.push({
    s: _0x933188,
    e: _0x933188 + _0x1e16eb,
    v: _0x3d2cf8
  });
  if (chunks.length > MAX_CHUNKS) {
    chunks.splice(0, chunks.length - MAX_CHUNKS);
  }
  while (chunks.length && chunks[0].e <= ringStart) {
    chunks.shift();
  }
  if (decoding) {
    pump();
  }
}
function voicedIn(_0x3aa337, _0x3e946f) {
  for (let _0x55e8de = chunks.length - 1; _0x55e8de >= 0 && chunks[_0x55e8de].e > _0x3aa337; _0x55e8de--) {
    if (chunks[_0x55e8de].v && chunks[_0x55e8de].s < _0x3e946f) {
      return true;
    }
  }
  return false;
}
function lastTokenAt(_0x11bce9) {
  const _0x548b45 = _0x11bce9.timestamps;
  if (_0x548b45?.length) {
    return streamBase + Math.round(((_0x11bce9.start_time ?? 0) + _0x548b45[_0x548b45.length - 1]) * SR);
  } else {
    return -1;
  }
}
function pauseStart(_0xce5db4) {
  if (fedToStream - segBegin >= RULE3_S * SR) {
    return fedToStream;
  }
  const _0x573905 = lastTokenAt(_0xce5db4);
  const _0x19d17f = _0x573905 >= 0 ? _0x573905 : segBegin;
  let _0x26ee0f = segBegin;
  let _0x5bdeea = chunks.length - 1;
  while (_0x5bdeea >= 0 && (!chunks[_0x5bdeea].v || !(chunks[_0x5bdeea].s < _0x19d17f))) {
    _0x5bdeea--;
  }
  if (_0x5bdeea >= 0) {
    _0x26ee0f = chunks[_0x5bdeea].e;
    let _0x394e65 = _0x5bdeea;
    for (let _0x1ea1fc = _0x5bdeea - 1; _0x1ea1fc >= 0; _0x1ea1fc--) {
      if (!chunks[_0x1ea1fc].v) {
        continue;
      }
      if (chunks[_0x394e65].s - chunks[_0x1ea1fc].e >= silenceSamples) {
        if (segOpen && chunks[_0x394e65].s > segStart) {
          return -1;
        }
        break;
      }
      _0x394e65 = _0x1ea1fc;
    }
  }
  _0x26ee0f = Math.max(_0x26ee0f, chunks.length ? chunks[0].s : ringStart);
  for (const _0x6de3a6 of chunks) {
    if (!_0x6de3a6.v || _0x6de3a6.e <= _0x26ee0f) {
      continue;
    }
    if (_0x6de3a6.s >= fedToStream) {
      break;
    }
    if (_0x6de3a6.s - _0x26ee0f >= silenceSamples) {
      return _0x26ee0f;
    }
    _0x26ee0f = _0x6de3a6.e;
  }
  if (fedToStream - _0x26ee0f >= silenceSamples) {
    return _0x26ee0f;
  } else {
    return -1;
  }
}
function resetStream(_0x222b89, _0x3bf735) {
  _0x222b89.reset(_0x3bf735);
  segOpen = false;
  lastText = "";
  const _0xd52498 = _0x222b89.getResult(_0x3bf735).start_time;
  segBegin = typeof _0xd52498 === "number" && Number.isFinite(_0xd52498) ? Math.min(fedToStream, Math.max(streamBase, streamBase + Math.round(_0xd52498 * SR))) : fedToStream;
}
function endHeld(_0x4a855c, _0x54f347) {
  const _0x48e6e2 = held;
  if (!_0x48e6e2) {
    return;
  }
  held = null;
  const _0x52db8e = _0x4a855c.getResult(_0x54f347);
  const _0x201b0e = lastTokenAt(_0x52db8e);
  const _0x59ae64 = _0x201b0e > _0x48e6e2.end && !voicedIn(_0x48e6e2.quietFrom, _0x201b0e) ? Math.min(fedToStream, _0x201b0e) : _0x48e6e2.end;
  post({
    op: "final",
    epoch: epoch,
    text: clean(_0x52db8e.text) || lastText,
    start: _0x48e6e2.start,
    end: _0x59ae64
  });
  if (!freshAtTurn(_0x4a855c, _0x48e6e2.quietFrom, _0x48e6e2.end)) {
    resetStream(_0x4a855c, _0x54f347);
  }
}
function freshAtTurn(_0x2d9232, _0x40bdd8, _0x10e013) {
  if (_0x40bdd8 < 0) {
    return false;
  }
  let _0x414de3 = -1;
  const _0x2f2abc = Math.max(_0x40bdd8, _0x10e013);
  for (const _0x3d90bc of chunks) {
    if (_0x3d90bc.v && _0x3d90bc.e > _0x2f2abc) {
      _0x414de3 = Math.max(_0x3d90bc.s, _0x2f2abc);
      break;
    }
  }
  const _0x5b47b4 = _0x414de3 >= 0 && _0x414de3 < fedToStream;
  const _0x245d66 = Math.min(fedToStream, Math.max(ringStart, restartFloor, _0x2f2abc, (_0x5b47b4 ? _0x414de3 : fedToStream) - PREROLL_SAMPLES));
  if (_0x245d66 <= streamBase) {
    return false;
  }
  redecoded += Math.max(0, fedToStream - _0x245d66);
  stream = _0x2d9232.createStream();
  streamBase = _0x245d66;
  fedToStream = _0x245d66;
  segBegin = _0x245d66;
  segOpen = false;
  lastText = "";
  held = null;
  deafOnset = -1;
  deafVoiced = 0;
  deafFired = false;
  deafLastVoiced = _0x245d66;
  tokenFed = _0x245d66;
  reportLag(true);
  return true;
}
const FLAT_SAMPLES = 160;
function dither(_0x5d1b36) {
  let _0x272232 = Math.imul(_0x5d1b36 ^ -1640531527, 2246822507);
  _0x272232 = Math.imul(_0x272232 ^ _0x272232 >>> 13, 3266489909);
  _0x272232 ^= _0x272232 >>> 16;
  return ((_0x272232 & 65535) - (_0x272232 >>> 16) + 0.5) / 65536;
}
function slice(_0x48967f, _0x2d7a41) {
  const _0x3d5685 = new Float32Array(_0x2d7a41 - _0x48967f);
  let _0xde2057 = NaN;
  let _0x4baa6d = 0;
  if (_0x48967f > ringStart && _0x48967f <= ringEnd) {
    _0xde2057 = ring[(_0x48967f - 1) % RING_SAMPLES];
    _0x4baa6d = 1;
    while (_0x4baa6d < FLAT_SAMPLES && _0x48967f - 1 - _0x4baa6d >= ringStart && ring[(_0x48967f - 1 - _0x4baa6d) % RING_SAMPLES] === _0xde2057) {
      _0x4baa6d++;
    }
  }
  for (let _0x2502cf = _0x48967f, _0x1819ed = 0; _0x2502cf < _0x2d7a41; _0x2502cf++, _0x1819ed++) {
    if (false) {
      if (_0x4bb21b.e > _0x31904e && _0x5cfd10.v) {
        return _0x2a0932.max(_0x35be30, _0x25c56c, _0xae7989.s - _0x15f288);
      }
    } else {
      const _0x4bd99f = ring[_0x2502cf % RING_SAMPLES];
      _0x4baa6d = _0x4bd99f === _0xde2057 ? _0x4baa6d + 1 : 1;
      _0xde2057 = _0x4bd99f;
      _0x3d5685[_0x1819ed] = (_0x4baa6d >= FLAT_SAMPLES ? Math.max(-32768, _0x4bd99f + dither(_0x2502cf)) : _0x4bd99f) / 32768;
    }
  }
  return _0x3d5685;
}
function decodeStart(_0x125f7c, _0x51e8a7) {
  const _0x16e425 = Math.min(Math.max(_0x125f7c, ringStart), ringEnd);
  const _0x36011e = runBack(_0x16e425, _0x51e8a7);
  if (_0x36011e >= 0) {
    return _0x36011e;
  }
  for (const _0x446535 of chunks) {
    if (_0x446535.e > _0x16e425 && _0x446535.v) {
      return Math.max(_0x16e425, ringStart, _0x446535.s - PREROLL_SAMPLES);
    }
  }
  return ringEnd;
}
function runBack(_0x204cf5, _0x1d5456) {
  let _0x4dbdc9 = -1;
  for (let _0x3642e3 = chunks.length - 1; _0x3642e3 >= 0; _0x3642e3--) {
    if (chunks[_0x3642e3].s < _0x204cf5) {
      _0x4dbdc9 = chunks[_0x3642e3].e >= _0x204cf5 ? _0x3642e3 : -1;
      break;
    }
  }
  if (_0x4dbdc9 < 0 || !chunks[_0x4dbdc9].v) {
    return -1;
  }
  while (_0x4dbdc9 > 0 && chunks[_0x4dbdc9 - 1].v && chunks[_0x4dbdc9 - 1].e === chunks[_0x4dbdc9].s) {
    _0x4dbdc9--;
  }
  return Math.max(ringStart, chunks[_0x4dbdc9].s, _0x204cf5 - LOSS_BACKOFF_SAMPLES, Math.min(_0x1d5456, _0x204cf5));
}
function keepDecode(_0x28ebe8, _0x28e2ba) {
  const _0x19b3f0 = Math.min(Math.max(_0x28ebe8, ringStart), ringEnd);
  const _0x22ff42 = runBack(_0x19b3f0, _0x28e2ba);
  restartFloor = _0x22ff42 >= 0 ? _0x22ff42 : _0x19b3f0;
}
function clearDeafWatch(_0x442b2e) {
  deafOnset = -1;
  deafVoiced = 0;
  deafLastVoiced = _0x442b2e;
  deafFired = false;
  tokenFed = _0x442b2e;
}
function watchDeaf(_0x43d88a, _0x381ffb) {
  const _0x407932 = _0x43d88a + _0x381ffb;
  const _0x39178e = silenceSamples + TOKEN_LAG_SAMPLES;
  for (const _0x2f8690 of chunks) {
    if (_0x2f8690.e <= _0x43d88a) {
      continue;
    }
    if (_0x2f8690.s >= _0x407932) {
      break;
    }
    if (!_0x2f8690.v) {
      continue;
    }
    const _0x55e6be = Math.max(_0x43d88a, _0x2f8690.s);
    const _0x2804a4 = Math.min(_0x407932, _0x2f8690.e);
    if (_0x2804a4 <= _0x55e6be) {
      continue;
    }
    if (deafOnset >= 0 && _0x55e6be - deafLastVoiced >= _0x39178e) {
      deafOnset = -1;
      deafVoiced = 0;
      deafFired = false;
    }
    if (deafOnset < 0) {
      deafOnset = _0x55e6be;
    }
    deafVoiced += _0x2804a4 - _0x55e6be;
    deafLastVoiced = _0x2804a4;
  }
}
function restartDeaf(_0x14a19d) {
  const _0x306681 = restartPoint();
  deafFired = true;
  const _0x569c15 = _0x306681 <= streamBase;
  post({
    op: "restart",
    epoch: epoch,
    from: _0x569c15 ? -1 : _0x306681,
    fed: fedToStream,
    onset: deafOnset,
    voiced: deafVoiced,
    by: restartBy(_0x306681)
  });
  if (_0x569c15) {
    return;
  }
  redecoded += Math.max(0, fedToStream - _0x306681);
  if (segOpen) {
    post({
      op: "final",
      epoch: epoch,
      text: lastText,
      start: segStart,
      end: Math.max(segStart, deafOnset)
    });
  }
  stream = _0x14a19d.createStream();
  streamBase = _0x306681;
  fedToStream = _0x306681;
  segBegin = _0x306681;
  segOpen = false;
  lastText = "";
  held = null;
  deafOnset = -1;
  deafVoiced = 0;
  deafLastVoiced = _0x306681;
  tokenFed = _0x306681;
  reportLag(true);
}
function restartPoint() {
  return Math.max(ringStart, tokenFed, deafOnset - PREROLL_SAMPLES, restartFloor);
}
function restartBy(_0x156ad4) {
  if (_0x156ad4 === deafOnset - PREROLL_SAMPLES) {
    return "onset";
  }
  if (_0x156ad4 === restartFloor) {
    return "floor";
  }
  if (_0x156ad4 === tokenFed) {
    return "token";
  }
  return "ring";
}
function redoFrom() {
  if (deafOnset < 0 || deafFired || fedToStream - deafLastVoiced >= silenceSamples + TOKEN_LAG_SAMPLES) {
    return -1;
  }
  const _0x37bc9c = restartPoint();
  if (_0x37bc9c > streamBase) {
    return _0x37bc9c;
  } else {
    return -1;
  }
}
function reportLag(_0x1d2037) {
  const _0x4035e6 = Date.now();
  if (fedToStream >= ringEnd) {
    redecoded = 0;
  }
  if (!_0x1d2037 && _0x4035e6 - lastLagAt < LAG_REPORT_MS) {
    return;
  }
  lastLagAt = _0x4035e6;
  post({
    op: "lag",
    epoch: epoch,
    fed: ringEnd,
    decoded: fedToStream,
    redo: redoFrom(),
    again: redecoded
  });
}
function startDecode(_0x4c5ba9, _0x4475a2, _0x4412f1, _0x2d8616) {
  if (!rec) {
    return;
  }
  epoch = _0x4c5ba9;
  const _0x187942 = _0x4412f1 ? decodeStart(_0x4475a2, _0x2d8616) : Math.min(Math.max(_0x4475a2, ringStart), ringEnd);
  stream = rec.createStream();
  streamBase = _0x187942;
  fedToStream = _0x187942;
  segBegin = _0x187942;
  segOpen = false;
  lastText = "";
  held = null;
  clearDeafWatch(_0x187942);
  restartFloor = _0x187942;
  redecoded = 0;
  decoding = true;
  post({
    op: "decoding",
    epoch: epoch,
    from: _0x187942
  });
  pump();
}
function pump() {
  if (pumping) {
    return;
  }
  pumping = true;
  setImmediate(step);
}
function step() {
  pumping = false;
  const _0x15aa60 = rec;
  const _0x460cc7 = stream;
  if (!decoding || !_0x15aa60 || !_0x460cc7) {
    return;
  }
  if (fedToStream < ringStart) {
    fedToStream = ringStart;
  }
  const _0x8e3fcd = Math.min(ringEnd - fedToStream, SLICE_SAMPLES);
  if (_0x8e3fcd <= 0) {
    reportLag(true);
    return;
  }
  if (held && voicedIn(held.quietFrom, fedToStream + _0x8e3fcd)) {
    endHeld(_0x15aa60, _0x460cc7);
    if (stream !== _0x460cc7) {
      pump();
      return;
    }
  }
  _0x460cc7.acceptWaveform({
    sampleRate: SR,
    samples: slice(fedToStream, fedToStream + _0x8e3fcd)
  });
  watchDeaf(fedToStream, _0x8e3fcd);
  fedToStream += _0x8e3fcd;
  let _0x472d0d = 0;
  while (_0x15aa60.isReady(_0x460cc7)) {
    _0x15aa60.decode(_0x460cc7);
    _0x472d0d++;
  }
  const _0x222990 = _0x15aa60.getResult(_0x460cc7);
  const _0x4f5d4d = clean(_0x222990.text);
  if (_0x4f5d4d && _0x4f5d4d !== lastText) {
    if (!segOpen) {
      segOpen = true;
      const _0x3ce493 = (_0x222990.start_time ?? 0) + (_0x222990.timestamps?.[0] ?? 0);
      const _0x1bc6d5 = streamBase + Math.round(_0x3ce493 * SR);
      segStart = _0x1bc6d5 >= segBegin && _0x1bc6d5 <= fedToStream ? _0x1bc6d5 : segBegin;
    }
    lastText = _0x4f5d4d;
    post({
      op: "partial",
      epoch: epoch,
      text: _0x4f5d4d,
      start: segStart
    });
    clearDeafWatch(fedToStream);
  }
  if (held) {
    held.decodes += _0x472d0d;
    if (held.decodes > 0) {
      endHeld(_0x15aa60, _0x460cc7);
    }
  } else if (_0x15aa60.isEndpoint(_0x460cc7)) {
    const _0x4fee72 = segOpen ? segStart : segBegin;
    const _0x2c031e = segOpen || _0x4f5d4d ? pauseStart(_0x222990) : -1;
    held = segOpen || _0x4f5d4d ? {
      start: _0x4fee72,
      end: fedToStream,
      quietFrom: _0x2c031e,
      decodes: 0
    } : null;
    if (held && _0x2c031e >= 0) {
      held.end = Math.max(_0x4fee72, Math.min(fedToStream, _0x2c031e + silenceSamples));
      if (voicedIn(_0x2c031e, fedToStream)) {
        endHeld(_0x15aa60, _0x460cc7);
      }
    } else if (held) {
      endHeld(_0x15aa60, _0x460cc7);
    } else {
      resetStream(_0x15aa60, _0x460cc7);
    }
  }
  if (!held && !deafFired && deafVoiced >= DEAF_VOICED_SAMPLES) {
    restartDeaf(_0x15aa60);
  }
  reportLag(fedToStream >= ringEnd);
  if (fedToStream < ringEnd) {
    pump();
  }
}
function selfTestAudio(_0x409d6b) {
  const _0xdc3d61 = Math.round(_0x409d6b * SR);
  const _0x577f9c = new Float32Array(_0xdc3d61);
  let _0x43487b = 625341585;
  const _0xade0e6 = () => {
    _0x43487b = Math.imul(_0x43487b, 1103515245) + 12345 >>> 0;
    return _0x43487b / 4294967296 - 0.5;
  };
  let _0x3d9ec6 = 0;
  for (let _0x4f3e88 = 0; _0x4f3e88 < _0xdc3d61; _0x4f3e88++) {
    const _0x388312 = _0x4f3e88 / SR;
    const _0x36c908 = 150 + Math.sin(Math.PI * 2 * 0.6 * _0x388312) * 45 + Math.sin(Math.PI * 2 * 3.1 * _0x388312) * 20;
    _0x3d9ec6 += Math.PI * 2 * _0x36c908 / SR;
    const _0x39a2f3 = 0.5 + Math.sin(Math.PI * 2 * 1.7 * _0x388312) * 0.5;
    let _0x481790 = 0;
    for (let _0x501ccc = 1; _0x501ccc <= 10; _0x501ccc++) {
      _0x481790 += Math.sin(_0x501ccc * _0x3d9ec6) * (_0x501ccc <= 3 ? 1 : _0x39a2f3) / _0x501ccc;
    }
    const _0x413384 = 0.5 - Math.cos(Math.PI * 2 * 4 * _0x388312) * 0.5;
    const _0x54fcfa = _0x388312 % 3 > 2.4 ? 0 : 1;
    _0x577f9c[_0x4f3e88] = _0x481790 * 0.2 * _0x413384 * _0x54fcfa + _0xade0e6() * 0.004;
  }
  return _0x577f9c;
}
function selfTest(_0x33d3c0) {
  const _0x3eacfb = rec;
  if (!_0x3eacfb) {
    post({
      op: "failed",
      error: "self-test before the model loaded"
    });
    return;
  }
  const _0x350682 = selfTestAudio(_0x33d3c0);
  let _0xc4168d = process.memoryUsage().rss;
  const _0x46c878 = process.hrtime.bigint();
  try {
    const _0x574f2c = _0x3eacfb.createStream();
    for (let _0x518036 = 0; _0x518036 < _0x350682.length; _0x518036 += SLICE_SAMPLES) {
      _0x574f2c.acceptWaveform({
        sampleRate: SR,
        samples: _0x350682.slice(_0x518036, Math.min(_0x350682.length, _0x518036 + SLICE_SAMPLES))
      });
      while (_0x3eacfb.isReady(_0x574f2c)) {
        _0x3eacfb.decode(_0x574f2c);
      }
      clean(_0x3eacfb.getResult(_0x574f2c).text);
      if (_0x3eacfb.isEndpoint(_0x574f2c)) {
        _0x3eacfb.reset(_0x574f2c);
      }
      _0xc4168d = Math.max(_0xc4168d, process.memoryUsage().rss);
    }
  } catch (_0x5b56f2) {
    post({
      op: "failed",
      error: String(_0x5b56f2?.message || _0x5b56f2).slice(0, 500)
    });
    return;
  }
  const _0x22cfae = Number(process.hrtime.bigint() - _0x46c878) / 1000000;
  post({
    op: "selftest",
    audioMs: Math.round(_0x33d3c0 * 1000),
    decodeMs: Math.round(_0x22cfae),
    rssMB: Math.round(_0xc4168d / 1048576)
  });
}
function load(_0x340197) {
  const _0x332101 = Date.now();
  try {
    if (true) {
      try {
        os.setPriority(0, os.constants.priority.PRIORITY_BELOW_NORMAL);
      } catch {}
      modelDir = _0x340197.modelDir;
      numThreads = Math.max(1, Math.trunc(_0x340197.numThreads || 1));
      const _0x60b3a6 = _0x340197.silenceMs || 600;
      silenceSamples = Math.round(_0x60b3a6 / 1000 * SR);
      rec = createRecognizer(_0x60b3a6);
      post({
        op: "ready",
        ms: Date.now() - _0x332101
      });
    } else {
      _0x230d01 = _0x45df7b?.code !== "ESRCH";
    }
  } catch (_0x525eab) {
    post({
      op: "failed",
      error: String(_0x525eab?.message || _0x525eab).slice(0, 500)
    });
  }
}
port.on("message", _0x431c73 => {
  const _0x32d253 = _0x431c73.data;
  switch (_0x32d253?.op) {
    case "audio":
      if (_0x32d253.pcm instanceof Int16Array && Number.isFinite(_0x32d253.at)) {
        onAudio(_0x32d253.at, _0x32d253.pcm, _0x32d253.voiced === true);
      }
      return;
    case "decode":
      startDecode(_0x32d253.epoch, _0x32d253.from, _0x32d253.adjust === true, Number.isFinite(_0x32d253.floor) ? _0x32d253.floor : -1);
      return;
    case "keep":
      if (decoding && _0x32d253.epoch === epoch && Number.isFinite(_0x32d253.from)) {
        keepDecode(_0x32d253.from, Number.isFinite(_0x32d253.floor) ? _0x32d253.floor : -1);
      }
      return;
    case "idle":
      decoding = false;
      stream = null;
      segOpen = false;
      lastText = "";
      held = null;
      clearDeafWatch(0);
      redecoded = 0;
      return;
    case "session":
      resetSession();
      return;
    case "init":
      if (!rec) {
        load(_0x32d253);
      }
      return;
    case "selftest":
      selfTest(Math.min(60, Math.max(1, Number(_0x32d253.seconds) || 20)));
      return;
  }
});