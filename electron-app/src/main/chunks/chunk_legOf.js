import { LIVENESS_ANSWERS } from "./chunk_LIVENESS_ANSWERS.js";
export function legOf(_0x3658e9, _0x5e3500) {
  if (!_0x5e3500 || !_0x3658e9 || typeof _0x3658e9 !== "object") {
    return "bounded";
  }
  const _0x268aaa = Object.keys(_0x3658e9);
  if (_0x268aaa.length === 1 && _0x268aaa[0] === "type") {
    return "loop";
  } else {
    return "bounded";
  }
}
export function matchAnswer(_0x456a96, _0x513fcc, _0x25ee15) {
  if (_0x25ee15 === "bounded") {
    while (
      _0x456a96.length &&
      _0x456a96[0].wroteAt &&
      _0x456a96[0].until < _0x513fcc
    ) {
      _0x456a96.shift();
    }
  }
  if (_0x456a96.length && _0x456a96[0].wroteAt) {
    return _0x456a96.shift();
  } else {
    return null;
  }
}
export function queueFrame(_0x12559a, _0x4172bd) {
  _0x12559a.push(_0x4172bd);
  if (_0x12559a.length > LIVENESS_ANSWERS.FRAMES_MAX) {
    _0x12559a.shift();
  }
}
export function writtenAhead(_0x2f6615, _0x4236ae, _0x4f9bcb, _0x438771) {
  let _0x262504 = null;
  for (const _0x2f5cc0 of _0x2f6615) {
    if (_0x2f5cc0 === _0x4236ae) {
      break;
    }
    if (
      _0x2f5cc0.wroteAt &&
      (_0x438771 === "loop" || _0x2f5cc0.until >= _0x4f9bcb)
    ) {
      _0x262504 = _0x2f5cc0;
    }
  }
  return _0x262504;
}
export function answerLevel(_0x28925f, _0x5a36c5, _0x51026f) {
  _0x28925f.answerMs = Math.max(0, _0x5a36c5);
  _0x28925f.healthy =
    _0x51026f !== "return" &&
    _0x28925f.answerMs <= LIVENESS_ANSWERS.HEALTHY_MAX_MS &&
    (!_0x28925f.ahead || _0x28925f.ahead.healthy === true);
  _0x28925f.level = _0x28925f.healthy && _0x51026f === "run";
  _0x28925f.ahead = null;
  return _0x28925f.level;
}
export function noteAnswer(_0xdf42cb, _0x235b55, _0xfc78d0, _0x3c31f7 = {}) {
  const _0x3c8e8f = Math.max(0, _0xfc78d0);
  if (_0x3c31f7.handshake) {
    _0xdf42cb.handshake = {
      at: _0x235b55,
      ms: _0x3c8e8f,
    };
    return false;
  }
  _0xdf42cb.samples.push({
    at: _0x235b55,
    ms: _0x3c8e8f,
  });
  if (_0xdf42cb.samples.length > LIVENESS_ANSWERS.MAX) {
    _0xdf42cb.samples.shift();
  }
  if (!_0x3c31f7.level || _0x3c8e8f > LIVENESS_ANSWERS.HEALTHY_MAX_MS) {
    return false;
  }
  const _0xe24def = _0xdf42cb.levels[_0xdf42cb.levels.length - 1];
  if (
    _0xe24def &&
    Math.floor(_0xe24def.at / 1000) === Math.floor(_0x235b55 / 1000)
  ) {
    _0xe24def.ms = Math.max(_0xe24def.ms, _0x3c8e8f);
    _0xe24def.at = _0x235b55;
  } else {
    _0xdf42cb.levels.push({
      at: _0x235b55,
      ms: _0x3c8e8f,
    });
  }
  while (
    _0xdf42cb.levels.length &&
    (_0xdf42cb.levels.length > LIVENESS_ANSWERS.LEVELS_MAX ||
      _0x235b55 - _0xdf42cb.levels[0].at > LIVENESS_ANSWERS.WINDOW_MS)
  ) {
    _0xdf42cb.levels.shift();
  }
  return true;
}
export function legChange(_0x283213) {
  _0x283213.samples = [];
  _0x283213.levels = [];
}
function median$1(_0x4f653a) {
  if (_0x4f653a.length === 0) {
    return 0;
  }
  const _0x459ece = [..._0x4f653a].sort(
    (_0x5ec67a, _0x643870) => _0x5ec67a - _0x643870,
  );
  const _0x1b8b31 = _0x459ece.length >> 1;
  if (_0x459ece.length % 2) {
    return _0x459ece[_0x1b8b31];
  } else {
    return (_0x459ece[_0x1b8b31 - 1] + _0x459ece[_0x1b8b31]) / 2;
  }
}
function recent(_0x5520c4, _0x197ac6, _0x118519) {
  const _0x23e3ee = [];
  for (let _0x320868 = 0; _0x320868 < _0x5520c4.length; _0x320868++) {
    const _0x1c8489 = _0x5520c4[_0x320868];
    if (
      _0x197ac6 - _0x1c8489.at > _0x118519 &&
      _0x320868 < _0x5520c4.length - LIVENESS_ANSWERS.MIN
    ) {
      continue;
    }
    _0x23e3ee.push(_0x1c8489.ms);
  }
  return _0x23e3ee;
}
export function stepWaitMs(_0x4fdcf0, _0x299a6b, _0x2af9f9) {
  return Math.min(
    Math.max(_0x299a6b, _0x2af9f9),
    Math.round(_0x4fdcf0 + LIVENESS_ANSWERS.STEP_MARGIN * _0x299a6b),
  );
}
export function livenessWaitMs(
  _0x308bc8,
  _0x46697e,
  _0x45b44c,
  _0x42963e,
  _0x19b504 = LIVENESS_ANSWERS.WINDOW_MS,
) {
  const _0x3b8cfc = recent(_0x46697e.samples, _0x45b44c, _0x19b504);
  let _0x10e038 = 0;
  if (_0x3b8cfc.length) {
    const _0xf331d3 = median$1(_0x3b8cfc);
    const _0xf28958 = median$1(
      _0x3b8cfc.map((_0x39d4e3) => Math.abs(_0x39d4e3 - _0xf331d3)),
    );
    _0x10e038 = Math.max(
      _0x3b8cfc[_0x3b8cfc.length - 1],
      _0xf331d3 + _0xf28958 * 3,
    );
  } else if (_0x46697e.handshake) {
    _0x10e038 = _0x46697e.handshake.ms;
  }
  let _0x4e5167 = -1;
  for (const _0x26090a of _0x46697e.levels) {
    if (_0x45b44c - _0x26090a.at <= _0x19b504 && _0x26090a.ms > _0x4e5167) {
      _0x4e5167 = _0x26090a.ms;
    }
  }
  const _0x223360 =
    _0x4e5167 >= 0 ? stepWaitMs(_0x4e5167, _0x308bc8, _0x42963e) : 0;
  return Math.max(
    0,
    Math.min(Math.round(_0x308bc8 + _0x10e038), Math.max(_0x308bc8, _0x42963e)),
    _0x223360,
  );
}
export function answerDelayMs(
  _0xc6b0d8,
  _0x14d2f1,
  _0x469afe = LIVENESS_ANSWERS.WINDOW_MS,
) {
  const _0x430b7b = recent(_0xc6b0d8.samples, _0x14d2f1, _0x469afe).sort(
    (_0x5dee6b, _0x2fce1c) => _0x5dee6b - _0x2fce1c,
  );
  if (_0x430b7b.length) {
    return _0x430b7b[(_0x430b7b.length - 1) >> 1];
  } else {
    return -1;
  }
}
