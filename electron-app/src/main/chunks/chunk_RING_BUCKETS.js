import { LOOPBACK$1 } from "./chunk_source.js";
import { peakOf } from "./chunk_peakOf.js";
const RING_BUCKETS = 16;
class Track {
  buckets = [];
  chunks = [];
  lastChunkAt = 0;
  lastAudibleAt = 0;
  add(_0x36dc8d, _0x2563ef, _0x3a63db, _0x400b85) {
    const _0x5d1abe = peakOf(_0x2563ef);
    let _0x4608a2 = this.buckets.length
      ? this.buckets[this.buckets.length - 1]
      : undefined;
    if (!_0x4608a2 || _0x36dc8d > _0x4608a2.idx) {
      _0x4608a2 = {
        idx: _0x36dc8d,
        peak: 0,
        busy: false,
      };
      this.buckets.push(_0x4608a2);
      if (this.buckets.length > RING_BUCKETS) {
        this.buckets.shift();
      }
    }
    if (_0x5d1abe > _0x4608a2.peak) {
      _0x4608a2.peak = _0x5d1abe;
    }
    if (_0x400b85) {
      _0x4608a2.busy = true;
    }
    this.lastChunkAt = _0x3a63db;
    if (_0x5d1abe > LOOPBACK$1.SILENT_PEAK) {
      this.lastAudibleAt = _0x3a63db;
    }
    this.chunks.push({
      at: _0x3a63db,
      buf: _0x2563ef,
    });
    const _0x3bba91 = _0x3a63db - LOOPBACK$1.REPLAY_MS - LOOPBACK$1.BUCKET_MS;
    while (this.chunks.length && this.chunks[0].at < _0x3bba91) {
      this.chunks.shift();
    }
  }
  get(_0x1754f3) {
    for (let _0x24773e = this.buckets.length - 1; _0x24773e >= 0; _0x24773e--) {
      if (this.buckets[_0x24773e].idx === _0x1754f3) {
        return this.buckets[_0x24773e];
      }
      if (this.buckets[_0x24773e].idx < _0x1754f3) {
        return undefined;
      }
    }
  }
  recent(_0x15c63c) {
    const _0x39c87e = _0x15c63c - LOOPBACK$1.REPLAY_MS;
    return this.chunks
      .filter((_0x54f284) => _0x54f284.at >= _0x39c87e)
      .map((_0x5376cf) => _0x5376cf.buf);
  }
  clear() {
    this.buckets.length = 0;
    this.chunks = [];
    this.lastChunkAt = 0;
  }
}
export class LoopbackSourceSwitch {
  active = "endpoint";
  t0;
  tracks = {
    endpoint: new Track(),
    process: new Track(),
  };
  lastSwitchAt = 0;
  probeWantedAt = 0;
  accountedIdx;
  s = {
    switches: 0,
    toProcess: 0,
    toEndpoint: 0,
    firstSwitchMs: -1,
    epSignalMs: 0,
    procSignalMs: 0,
    procOnlyMs: 0,
    epOnlyMs: 0,
  };
  constructor(_0x28c3cb) {
    this.t0 = _0x28c3cb;
    this.accountedIdx = -1;
  }
  idx(_0x3fe3e6) {
    return Math.floor((_0x3fe3e6 - this.t0) / LOOPBACK$1.BUCKET_MS);
  }
  push(_0x106d3e, _0x3172e2, _0x22be6f, _0x4a0ac6 = false) {
    const _0x1c10ad = this.idx(_0x22be6f);
    this.tracks[_0x106d3e].add(_0x1c10ad, _0x3172e2, _0x22be6f, _0x4a0ac6);
    this.account(_0x1c10ad);
    if (_0x106d3e === this.active) {
      return {
        forward: [_0x3172e2],
        switched: null,
      };
    }
    if (
      this.active === "process" &&
      _0x22be6f - this.tracks.process.lastChunkAt > LOOPBACK$1.STALE_MS
    ) {
      this.switchTo("endpoint", _0x22be6f);
      return {
        forward: [_0x3172e2],
        switched: "endpoint",
      };
    }
    if (
      _0x4a0ac6 ||
      _0x22be6f - this.lastSwitchAt < LOOPBACK$1.HOLD_MS ||
      !this.shouldSwitchTo(_0x106d3e, _0x1c10ad)
    ) {
      return {
        forward: [],
        switched: null,
      };
    }
    this.switchTo(_0x106d3e, _0x22be6f);
    return {
      forward: this.tracks[_0x106d3e].recent(_0x22be6f),
      switched: _0x106d3e,
    };
  }
  shouldSwitchTo(_0x40b641, _0x58badc) {
    const _0x29fbdc = this.tracks[this.active];
    const _0x351df3 = this.tracks[_0x40b641];
    let _0xbda69c = 0;
    for (
      let _0x5cba40 = _0x58badc - LOOPBACK$1.DECIDE_BUCKETS;
      _0x5cba40 < _0x58badc;
      _0x5cba40++
    ) {
      if (_0x5cba40 < 0) {
        return false;
      }
      const _0x2273f8 = _0x29fbdc.get(_0x5cba40);
      if (
        _0x2273f8 &&
        (_0x2273f8.peak > LOOPBACK$1.SILENT_PEAK || _0x2273f8.busy)
      ) {
        return false;
      }
      const _0x531c8e = _0x351df3.get(_0x5cba40);
      if (
        _0x531c8e &&
        _0x531c8e.peak >= LOOPBACK$1.SIGNAL_PEAK &&
        !_0x531c8e.busy
      ) {
        _0xbda69c++;
      }
    }
    return _0xbda69c >= LOOPBACK$1.SIGNAL_BUCKETS;
  }
  switchTo(_0x107f3e, _0x331cf2) {
    this.active = _0x107f3e;
    this.lastSwitchAt = _0x331cf2;
    this.s.switches++;
    if (_0x107f3e === "process") {
      this.s.toProcess++;
    } else {
      this.s.toEndpoint++;
    }
    if (this.s.firstSwitchMs < 0) {
      this.s.firstSwitchMs = _0x331cf2 - this.t0;
    }
  }
  account(_0x35e453) {
    const _0x103f77 = _0x35e453 - 1;
    const _0x42bab5 = Math.max(
      this.accountedIdx + 1,
      _0x103f77 - RING_BUCKETS + 1,
    );
    for (let _0xf8ac8 = _0x42bab5; _0xf8ac8 <= _0x103f77; _0xf8ac8++) {
      const _0x11422d = this.tracks.endpoint.get(_0xf8ac8);
      const _0x122dc6 = this.tracks.process.get(_0xf8ac8);
      if ((_0x11422d && _0x11422d.busy) || (_0x122dc6 && _0x122dc6.busy)) {
        continue;
      }
      const _0x533d25 = !!_0x11422d && _0x11422d.peak >= LOOPBACK$1.SIGNAL_PEAK;
      const _0x29e6f7 = !!_0x122dc6 && _0x122dc6.peak >= LOOPBACK$1.SIGNAL_PEAK;
      if (_0x533d25) {
        this.s.epSignalMs += LOOPBACK$1.BUCKET_MS;
      }
      if (_0x29e6f7) {
        this.s.procSignalMs += LOOPBACK$1.BUCKET_MS;
      }
      if (
        _0x29e6f7 &&
        (!_0x11422d || _0x11422d.peak <= LOOPBACK$1.SILENT_PEAK)
      ) {
        this.s.procOnlyMs += LOOPBACK$1.BUCKET_MS;
      }
      if (_0x533d25 && _0x122dc6 && _0x122dc6.peak <= LOOPBACK$1.SILENT_PEAK) {
        this.s.epOnlyMs += LOOPBACK$1.BUCKET_MS;
      }
    }
    if (_0x103f77 > this.accountedIdx) {
      this.accountedIdx = _0x103f77;
    }
  }
  wantProbe(_0x339857) {
    if (this.active === "process") {
      return true;
    }
    const _0x46ae0b =
      _0x339857 - Math.max(this.tracks.endpoint.lastAudibleAt, this.t0);
    if (_0x46ae0b >= LOOPBACK$1.PROBE_AFTER_SILENT_MS) {
      this.probeWantedAt = _0x339857;
      return true;
    }
    return (
      this.probeWantedAt > 0 &&
      _0x339857 - this.probeWantedAt < LOOPBACK$1.PROBE_LINGER_MS
    );
  }
  processGone(_0x458607) {
    this.tracks.process.clear();
    if (this.active !== "process") {
      return false;
    }
    this.switchTo("endpoint", _0x458607);
    return true;
  }
  silentForMs(_0x437cd6) {
    return (
      _0x437cd6 -
      Math.max(
        this.tracks.endpoint.lastAudibleAt,
        this.tracks.process.lastAudibleAt,
        this.t0,
      )
    );
  }
  stats() {
    return {
      final: this.active,
      ...this.s,
    };
  }
}
export class CaptureSourceCounters {
  constructor(
    _0x485464,
    _0x24330a = null,
    _0x369916 = _0x485464 === "wasapi" ? "main" : "renderer",
  ) {
    this.path = _0x485464;
    this.sw = _0x24330a;
    this.feed = _0x369916;
  }
  probes = 0;
  probeMs = 0;
  probeFails = 0;
  outChanges = 0;
  reacquires = 0;
  reacquireFails = 0;
  midSilent = 0;
  micSwitchMs = -1;
  outputs = -1;
  commDiffers = -1;
  probeOff = 0;
  hostRecreates = 0;
  hostAcquireMs = -1;
  get micSwitched() {
    return this.micSwitchMs >= 0;
  }
  build() {
    const _0x5365af = this.sw ? this.sw.stats() : null;
    return {
      v: 1,
      path: this.path,
      final: this.micSwitched
        ? "mic"
        : this.path === "wasapi"
          ? "native"
          : _0x5365af
            ? _0x5365af.final
            : "endpoint",
      switches: _0x5365af ? _0x5365af.switches : 0,
      toProcess: _0x5365af ? _0x5365af.toProcess : 0,
      toEndpoint: _0x5365af ? _0x5365af.toEndpoint : 0,
      firstSwitchMs: _0x5365af ? _0x5365af.firstSwitchMs : -1,
      probeOff: this.probeOff,
      probes: this.probes,
      probeMs: Math.round(this.probeMs),
      probeFails: this.probeFails,
      epSignalMs: _0x5365af ? _0x5365af.epSignalMs : 0,
      procSignalMs: _0x5365af ? _0x5365af.procSignalMs : 0,
      procOnlyMs: _0x5365af ? _0x5365af.procOnlyMs : 0,
      epOnlyMs: _0x5365af ? _0x5365af.epOnlyMs : 0,
      outChanges: this.outChanges,
      reacquires: this.reacquires,
      reacquireFails: this.reacquireFails,
      midSilent: this.midSilent,
      micSwitchMs: this.micSwitchMs,
      outputs: this.outputs,
      commDiffers: this.commDiffers,
      feed: this.feed,
      hostRecreates: this.hostRecreates,
      hostAcquireMs: Math.round(this.hostAcquireMs),
    };
  }
}
export function settleWithin(_0x18aa74, _0x5b1354) {
  return new Promise((_0x49d08a) => {
    const _0x5af5b8 = setTimeout(() => _0x49d08a("timeout"), _0x5b1354);
    _0x18aa74.then(
      (_0x30a9d1) => {
        clearTimeout(_0x5af5b8);
        _0x49d08a({
          ok: true,
          value: _0x30a9d1,
        });
      },
      (_0x4b34ff) => {
        clearTimeout(_0x5af5b8);
        _0x49d08a({
          ok: false,
          error: _0x4b34ff,
        });
      },
    );
  });
}
export function micSwitchFailure(_0x109b4b) {
  const _0x11aa55 = /^fail:mic (\S+)/.exec(_0x109b4b);
  if (_0x11aa55) {
    const _0x5277aa = _0x11aa55[1];
    if (_0x5277aa === "NotAllowedError" || _0x5277aa === "SecurityError") {
      return "permission";
    }
    if (_0x5277aa === "NotFoundError" || _0x5277aa === "OverconstrainedError") {
      return "no-mic";
    }
    if (_0x5277aa === "NotReadableError" || _0x5277aa === "AbortError") {
      return "mic-busy";
    }
    return "mic";
  }
  if (/^fail:(replaced|not-recording|source)/.test(_0x109b4b)) {
    return "retry";
  }
  if (/^fail:no-session-page/.test(_0x109b4b)) {
    return "no-page";
  }
  return "unresponsive";
}
export const CANDIDATE_MIC_VOICE_SEC = 0.2;
