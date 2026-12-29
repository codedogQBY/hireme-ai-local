export function peakOf(_0x3f445e) {
  const _0x2edf8e = _0x3f445e.length >> 1;
  const _0x23ff88 =
    (_0x3f445e.byteOffset & 1) === 0
      ? new Int16Array(_0x3f445e.buffer, _0x3f445e.byteOffset, _0x2edf8e)
      : null;
  let _0x3b8eda = 0;
  for (let _0xe0ea02 = 0; _0xe0ea02 < _0x2edf8e; _0xe0ea02++) {
    const _0x437143 = _0x23ff88
      ? _0x23ff88[_0xe0ea02]
      : _0x3f445e.readInt16LE(_0xe0ea02 << 1);
    const _0xcf7525 = _0x437143 < 0 ? -_0x437143 : _0x437143;
    if (_0xcf7525 > _0x3b8eda) {
      _0x3b8eda = _0xcf7525;
    }
  }
  return _0x3b8eda;
}
const AUDIO_BYTES_PER_MS = 32;
const MAX_SEGS = 4096;
export class SocketAudioClock {
  ms = 0;
  segs = [];
  lastReplayAt = 0;
  get writtenMs() {
    return this.ms;
  }
  write(_0x4493dc, _0x46786c, _0x389a6b) {
    if (_0x4493dc <= 0) {
      return;
    }
    const _0x25575b = _0x4493dc / AUDIO_BYTES_PER_MS;
    this.segs.push({
      from: this.ms,
      to: this.ms + _0x25575b,
      wallEnd: _0x46786c,
      replay: _0x389a6b,
    });
    this.ms += _0x25575b;
    if (_0x389a6b) {
      this.lastReplayAt = _0x46786c;
    }
    if (this.segs.length > MAX_SEGS) {
      this.segs.splice(0, this.segs.length - MAX_SEGS);
    }
  }
  wallAt(_0x4a1f78) {
    if (
      !Number.isFinite(_0x4a1f78) ||
      _0x4a1f78 < 0 ||
      _0x4a1f78 > this.ms + 50 ||
      this.segs.length === 0
    ) {
      return null;
    }
    let _0x2f18e6 = 0;
    let _0x345b97 = this.segs.length - 1;
    if (_0x4a1f78 < this.segs[0].from) {
      return null;
    }
    while (_0x2f18e6 < _0x345b97) {
      const _0x4e8a88 = (_0x2f18e6 + _0x345b97 + 1) >> 1;
      if (this.segs[_0x4e8a88].from <= _0x4a1f78) {
        _0x2f18e6 = _0x4e8a88;
      } else {
        _0x345b97 = _0x4e8a88 - 1;
      }
    }
    const _0x582499 = this.segs[_0x2f18e6];
    if (_0x582499.replay) {
      return "replay";
    }
    return _0x582499.wallEnd - Math.max(0, _0x582499.to - _0x4a1f78);
  }
  recentReplay(_0x4941ef, _0x5ba9e5) {
    return this.lastReplayAt > 0 && _0x4941ef - this.lastReplayAt < _0x5ba9e5;
  }
}
export function vadMetaOf(
  _0x570887,
  _0x1bfca7,
  _0x1156df,
  _0x5dbb7c,
  _0x177f32,
  _0x349b95,
  _0x5f0561,
) {
  const _0x477cc4 = {
    sock: _0x1bfca7,
    live: _0x1156df,
    replay: false,
  };
  if (typeof _0x177f32 === "string" && _0x177f32) {
    _0x477cc4.itemId = _0x177f32;
  }
  if (!_0x570887) {
    return _0x477cc4;
  }
  const _0x2ac1ed =
    typeof _0x5dbb7c === "number" ? _0x570887.wallAt(_0x5dbb7c) : null;
  if (_0x2ac1ed === "replay") {
    _0x477cc4.replay = true;
  } else if (typeof _0x2ac1ed === "number") {
    _0x477cc4.wallMs = _0x2ac1ed;
  } else {
    _0x477cc4.replay = _0x570887.recentReplay(_0x349b95, _0x5f0561);
  }
  return _0x477cc4;
}
export const REPLAY_SUSPECT_MS = 10000;
