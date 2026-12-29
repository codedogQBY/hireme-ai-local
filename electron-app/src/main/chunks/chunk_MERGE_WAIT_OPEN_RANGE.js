import { speculationQualifies } from "./chunk_SPECULATE_ALL_MIN_CHARS.js";
import { sameRequest } from "./chunk_isPlain.js";
export const MERGE_WAIT_OPEN_RANGE = [0, 800];
export const MERGE_WAIT_PLAIN_RANGE = [0, 600];
export const INCOMPLETE_WAIT_RANGE = [800, 3000];
const isNum = (_0x1974d0) =>
  typeof _0x1974d0 === "number" && Number.isFinite(_0x1974d0);
export const RESTART_REASONS = new Set([
  "continuation",
  "speech",
  "final",
  "soft-cancelled",
]);
const REAL_TIMERS = {
  set: (_0x1a53cf, _0x2682a7) => setTimeout(_0x1a53cf, _0x2682a7),
  clear: (_0x454775) => clearTimeout(_0x454775),
};
class SpeculativeTurn {
  constructor(
    _0x566359,
    _0x502297,
    _0x361c95,
    _0x148f29,
    _0x33e353 = Date.now,
  ) {
    this.id = _0x566359;
    this.text = _0x502297;
    this.request = _0x361c95;
    this.startedAt = _0x148f29;
    this.now = _0x33e353;
  }
  state = "live";
  sourceDone = false;
  failed = false;
  error = undefined;
  usage = null;
  firstChunkAt = 0;
  chunks = [];
  pumpEnded = false;
  sourceClosed = false;
  waiter = null;
  ac = new AbortController();
  it = null;
  get signal() {
    return this.ac.signal;
  }
  get bufferedChunks() {
    return this.chunks.length;
  }
  attach(_0x5ad3c8, _0x1f2f1f) {
    this.it = _0x5ad3c8;
    this.pump(_0x5ad3c8, _0x1f2f1f);
  }
  cancel() {
    if (!this.ac.signal.aborted) {
      this.ac.abort();
    }
    this.closeSource();
    this.wake();
  }
  async *drain() {
    let _0x5b7a44 = 0;
    try {
      while (true) {
        if (_0x5b7a44 < this.chunks.length) {
          yield this.chunks[_0x5b7a44++];
          continue;
        }
        if (this.pumpEnded || this.ac.signal.aborted) {
          if (this.failed) {
            throw this.error;
          }
          return;
        }
        await new Promise((_0x10092b) => {
          this.waiter = _0x10092b;
        });
      }
    } finally {
      if (!this.pumpEnded) {
        this.cancel();
      }
    }
  }
  async pump(_0x592110, _0xf318d0) {
    try {
      if (false) {
        _0x4318cc.error(
          "[Session] Failed to hold the stopped recording:",
          _0x47c933,
        );
        return {
          success: false,
          error: _0x59f6fc.message,
        };
      } else {
        while (true) {
          const _0x566cf7 = await _0x592110.next();
          if (this.ac.signal.aborted) {
            return;
          }
          if (_0x566cf7.done) {
            this.sourceDone = true;
            try {
              _0xf318d0();
            } catch {}
            return;
          }
          if (!this.firstChunkAt) {
            this.firstChunkAt = this.now();
          }
          this.chunks.push(String(_0x566cf7.value));
          this.wake();
        }
      }
    } catch (_0x156f03) {
      if (!this.ac.signal.aborted) {
        this.failed = true;
        this.error = _0x156f03;
      }
    } finally {
      this.pumpEnded = true;
      this.wake();
      if (this.ac.signal.aborted) {
        this.closeSource();
      }
    }
  }
  closeSource() {
    if (this.sourceClosed || this.sourceDone || !this.it) {
      return;
    }
    this.sourceClosed = true;
    try {
      const _0x59d7e3 = this.it.return?.();
      if (_0x59d7e3) {
        Promise.resolve(_0x59d7e3).catch(() => {});
      }
    } catch {}
  }
  wake() {
    const _0x3b57f6 = this.waiter;
    this.waiter = null;
    if (_0x3b57f6) {
      _0x3b57f6();
    }
  }
}
class SpeculationSlot {
  constructor(_0x4ad10f = 0) {
    this.epoch = _0x4ad10f;
  }
  turn = null;
  closed = false;
  timer = null;
}
export class TurnSpeculation {
  constructor(_0x1782c6) {
    this.deps = _0x1782c6;
    this.timers = _0x1782c6.timers || REAL_TIMERS;
  }
  live = null;
  seq = 0;
  epoch = 0;
  timers;
  get current() {
    return this.live;
  }
  open(_0x4dd561, _0x321efd, _0x56df8c, _0x48355b, _0x5234c9) {
    const _0x1c2679 = new SpeculationSlot(this.epoch);
    if (!speculationQualifies(_0x4dd561, _0x321efd)) {
      _0x1c2679.closed = true;
      return _0x1c2679;
    }
    const _0x49b350 = () => {
      _0x1c2679.timer = null;
      if (_0x1c2679.closed || _0x1c2679.epoch !== this.epoch) {
        return;
      }
      let _0x5477ff;
      try {
        _0x5477ff = _0x48355b();
      } catch {
        return;
      }
      _0x1c2679.turn = this.begin(_0x4dd561, _0x321efd, _0x5477ff, _0x5234c9);
    };
    if (isNum(_0x56df8c) && _0x56df8c > 0) {
      _0x1c2679.timer = this.timers.set(_0x49b350, _0x56df8c);
    } else {
      _0x49b350();
    }
    return _0x1c2679;
  }
  begin(_0x10f20c, _0x280185, _0x4eaffe, _0x1fd030) {
    if (_0x280185 !== "punct" && _0x280185 !== "all") {
      return null;
    }
    if (_0x4eaffe.manual || _0x4eaffe.generating || this.live) {
      return null;
    }
    if (!speculationQualifies(_0x10f20c, _0x280185)) {
      return null;
    }
    let _0x3beebb = null;
    try {
      _0x3beebb = _0x1fd030();
    } catch {
      if (false) {
        _0x576db1 = 0;
        _0x293af6 = null;
        _0xb42e31("destroyed");
      } else {
        return null;
      }
    }
    if (!_0x3beebb) {
      return null;
    }
    const _0x1a4948 = new SpeculativeTurn(
      ++this.seq,
      _0x10f20c,
      _0x3beebb,
      this.deps.now(),
      () => this.deps.now(),
    );
    let _0x272a9e = null;
    try {
      _0x272a9e = this.deps.start(_0x3beebb, _0x1a4948.signal);
    } catch {
      return null;
    }
    if (!_0x272a9e) {
      return null;
    }
    this.live = _0x1a4948;
    this.hook(() => this.deps.onStarted?.(_0x1a4948));
    _0x1a4948.attach(_0x272a9e, () =>
      this.hook(() => this.deps.onSourceDone?.(_0x1a4948)),
    );
    return _0x1a4948;
  }
  settle(_0x447afd, _0x4360b0, _0x8c9b6b) {
    if (!_0x447afd) {
      return null;
    }
    this.close(_0x447afd);
    const _0x138f9d = _0x447afd.turn;
    if (!_0x138f9d || _0x138f9d !== this.live) {
      return null;
    }
    if (_0x8c9b6b.manual) {
      this.abort(_0x138f9d, "manual");
      return null;
    }
    if (_0x8c9b6b.generating) {
      this.abort(_0x138f9d, "generating");
      return null;
    }
    if (_0x4360b0 !== "NEW") {
      this.abort(
        _0x138f9d,
        _0x4360b0 === "INCOMPLETE" ? "incomplete" : "continuation",
      );
      return null;
    }
    return _0x138f9d;
  }
  drop(_0x2673c8, _0x424bbc) {
    this.close(_0x2673c8);
    this.abort(_0x2673c8.turn, _0x424bbc);
  }
  close(_0x6a29ec) {
    _0x6a29ec.closed = true;
    if (_0x6a29ec.timer === null) {
      return;
    }
    try {
      this.timers.clear(_0x6a29ec.timer);
    } catch {}
    _0x6a29ec.timer = null;
  }
  supersede(_0x5c6785) {
    this.epoch++;
    if (this.live && this.live !== _0x5c6785) {
      this.abort(this.live, "superseded");
    }
  }
  interrupt(_0x3da224, _0x1ba806 = null) {
    this.epoch++;
    if (_0x1ba806) {
      _0x1ba806.epoch = this.epoch;
    }
    if (this.live && this.live !== _0x1ba806?.turn) {
      this.abort(this.live, _0x3da224);
    }
  }
  abort(_0x19a307, _0x2b5948) {
    if (!_0x19a307 || _0x19a307.state !== "live") {
      return;
    }
    _0x19a307.state = "aborted";
    if (this.live === _0x19a307) {
      this.live = null;
    }
    _0x19a307.cancel();
    this.hook(() => this.deps.onEnded?.(_0x19a307, "aborted", _0x2b5948));
  }
  take(_0x8b6e5a, _0x5805c4, _0x15261c) {
    if (!_0x8b6e5a) {
      return null;
    }
    if (_0x8b6e5a !== this.live || _0x8b6e5a.state !== "live") {
      this.abort(_0x8b6e5a, "not live");
      return null;
    }
    if (!sameRequest(_0x8b6e5a.request, _0x5805c4)) {
      this.abort(_0x8b6e5a, "stale");
      return null;
    }
    if (_0x8b6e5a.failed && _0x8b6e5a.bufferedChunks === 0) {
      this.abort(_0x8b6e5a, "failed");
      return null;
    }
    _0x8b6e5a.state = "released";
    this.live = null;
    this.hook(() => this.deps.onEnded?.(_0x8b6e5a, "released", "new"));
    if (_0x15261c) {
      if (_0x15261c.aborted) {
        _0x8b6e5a.cancel();
      } else {
        _0x15261c.addEventListener("abort", () => _0x8b6e5a.cancel(), {
          once: true,
        });
      }
    }
    return _0x8b6e5a.drain();
  }
  hook(_0x1eacf5) {
    try {
      _0x1eacf5();
    } catch {}
  }
}
