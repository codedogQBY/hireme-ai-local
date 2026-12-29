import { MARK_STALE_MS, MAX_MARKS$1 } from "./chunk_PREROLL_MS.js";
export const SCORE_TAIL_SEC = 8;
export const CLASSIFY_DEADLINE_MS = 700;
const SLOW_WINDOW = 20;
const SLOW_MISS_RATIO = 0.3;
const SLOW_RECOVER_RATIO = 0.1;
export const SPEAKER_COUNT_CAP = 100000;
export const bump = (_0x30717d) => {
  if (_0x30717d >= SPEAKER_COUNT_CAP) {
    return SPEAKER_COUNT_CAP;
  }
  return _0x30717d + 1;
};
export class LoadMonitor {
  constructor(_0x39074c = CLASSIFY_DEADLINE_MS, _0x23b18a = SLOW_WINDOW) {
    this.deadlineMs = _0x39074c;
    this.size = _0x23b18a;
  }
  window = [];
  slow = false;
  get isSlow() {
    return this.slow;
  }
  note(_0xb3a344) {
    this.window.push(_0xb3a344);
    while (this.window.length > this.size) {
      this.window.shift();
    }
    if (this.window.length < Math.min(this.size, 8)) {
      return false;
    }
    const _0x1ff39f =
      this.window.filter((_0x14f6b9) => _0x14f6b9 > this.deadlineMs).length /
      this.window.length;
    const _0xf3781d = [...this.window].sort(
      (_0x4f6da9, _0xb90860) => _0x4f6da9 - _0xb90860,
    );
    const _0x3c07b7 = _0xf3781d[Math.floor(_0xf3781d.length / 2)];
    const _0x5cbf67 = this.slow;
    if (
      !this.slow &&
      (_0x1ff39f > SLOW_MISS_RATIO || _0x3c07b7 > this.deadlineMs)
    ) {
      this.slow = true;
    } else if (
      this.slow &&
      _0x1ff39f <= SLOW_RECOVER_RATIO &&
      _0x3c07b7 < this.deadlineMs * 0.6
    ) {
      this.slow = false;
    }
    return _0x5cbf67 !== this.slow;
  }
  reset() {
    this.window = [];
    this.slow = false;
  }
}
export class UtteranceMarks {
  constructor(_0x2aa02f = SCORE_TAIL_SEC * 1000, _0x574004 = MARK_STALE_MS) {
    this.fallbackMs = _0x2aa02f;
    this.staleMs = _0x574004;
  }
  queue = [];
  nextId = 1;
  sock = -1;
  get size() {
    return this.queue.length;
  }
  onSpeechStarted(_0x3c7f19, _0x2187af) {
    if (_0x2187af && !_0x2187af.live) {
      return;
    }
    if (_0x2187af) {
      this.adopt(_0x2187af.sock);
    }
    const _0x555a34 = _0x2187af?.wallMs !== undefined;
    this.queue.push({
      id: this.nextId++,
      sock: _0x2187af?.sock ?? -1,
      itemId: _0x2187af?.itemId,
      startMs: _0x555a34 ? _0x2187af.wallMs : _0x3c7f19,
      stopMs: 0,
      exactStart: _0x555a34,
      exactEnd: false,
      replay: !!_0x2187af?.replay,
    });
    while (this.queue.length > MAX_MARKS$1) {
      this.queue.shift();
    }
  }
  onSpeechStopped(_0xa76fa2, _0x180d81) {
    if (_0x180d81 && !_0x180d81.live) {
      return null;
    }
    if (_0x180d81) {
      this.adopt(_0x180d81.sock);
    }
    const _0x1e23e9 = _0x180d81?.itemId;
    let _0x53767e;
    if (
      _0x1e23e9 &&
      this.queue.some((_0xdeff96) => _0xdeff96.itemId === _0x1e23e9)
    ) {
      _0x53767e = this.queue.find(
        (_0x34e0df) => _0x34e0df.itemId === _0x1e23e9 && _0x34e0df.stopMs === 0,
      );
    } else {
      for (
        let _0x29e207 = this.queue.length - 1;
        _0x29e207 >= 0 && !_0x53767e;
        _0x29e207--
      ) {
        if (
          this.queue[_0x29e207].stopMs === 0 &&
          !this.queue[_0x29e207].itemId
        ) {
          _0x53767e = this.queue[_0x29e207];
        }
      }
    }
    if (!_0x53767e) {
      return null;
    }
    const _0x1ddafd = _0x180d81?.wallMs !== undefined;
    _0x53767e.stopMs = Math.max(
      _0x1ddafd ? _0x180d81.wallMs : _0xa76fa2,
      _0x53767e.startMs,
    );
    _0x53767e.exactEnd = _0x1ddafd;
    if (_0x180d81?.replay) {
      _0x53767e.replay = true;
    }
    return {
      id: _0x53767e.id,
      startMs: _0x53767e.startMs,
      stopMs: _0x53767e.stopMs,
      exactStart: _0x53767e.exactStart,
      exactEnd: _0x53767e.exactEnd,
      replay: _0x53767e.replay,
    };
  }
  onFinal(_0x470080, _0x2067d9) {
    const _0x4db392 = {
      startMs: _0x470080 - this.fallbackMs,
      endMs: _0x470080,
      marked: false,
      markId: 0,
      exactStart: false,
      exactEnd: false,
      ambiguous: false,
    };
    if (_0x2067d9 && !_0x2067d9.live) {
      return _0x4db392;
    }
    if (_0x2067d9) {
      this.adopt(_0x2067d9.sock);
    }
    this.queue = this.queue.filter(
      (_0x2a37be) =>
        _0x2a37be.stopMs === 0 || _0x470080 - _0x2a37be.stopMs <= this.staleMs,
    );
    const _0x178686 = _0x2067d9?.itemId;
    if (_0x178686) {
      const _0x1deb85 = this.queue.findIndex(
        (_0x286340) => _0x286340.itemId === _0x178686,
      );
      if (_0x1deb85 >= 0) {
        return this.windowOf(
          this.queue.splice(_0x1deb85, 1)[0],
          _0x470080,
          _0x2067d9,
          false,
        );
      }
    }
    const _0x27989a = [];
    for (let _0x18c302 = 0; _0x18c302 < this.queue.length; _0x18c302++) {
      if (!this.queue[_0x18c302].itemId) {
        _0x27989a.push(_0x18c302);
      }
    }
    const _0x207049 = _0x27989a.filter(
      (_0x1df7ca) => this.queue[_0x1df7ca].stopMs !== 0,
    );
    if (_0x207049.length === 0) {
      return _0x4db392;
    }
    const _0x361721 = _0x207049.length === 1 && _0x207049[0] === _0x27989a[0];
    const _0x4a706f = _0x207049[_0x207049.length - 1];
    const _0x26b185 = this.queue[_0x4a706f];
    const _0x1af912 = new Set(
      _0x27989a.filter((_0x1b0f24) => _0x1b0f24 <= _0x4a706f),
    );
    this.queue = this.queue.filter(
      (_0x337b66, _0x558bb1) => !_0x1af912.has(_0x558bb1),
    );
    return this.windowOf(_0x26b185, _0x470080, _0x2067d9, !_0x361721);
  }
  clear() {
    this.queue = [];
  }
  windowOf(_0x167eac, _0x509029, _0x15e957, _0x339e6f) {
    const _0xbceaa6 = _0x167eac.stopMs !== 0 ? _0x167eac.stopMs : _0x509029;
    return {
      startMs: _0x167eac.startMs,
      endMs: Math.max(_0xbceaa6, _0x167eac.startMs),
      marked: !_0x339e6f && !_0x167eac.replay && !_0x15e957?.replay,
      markId: _0x167eac.id,
      exactStart: _0x167eac.exactStart,
      exactEnd: _0x167eac.stopMs !== 0 && _0x167eac.exactEnd,
      ambiguous: _0x339e6f,
    };
  }
  adopt(_0x28a3b5) {
    if (_0x28a3b5 === this.sock) {
      return;
    }
    this.sock = _0x28a3b5;
    this.queue = this.queue.filter((_0xbc980) => _0xbc980.sock === _0x28a3b5);
  }
}
