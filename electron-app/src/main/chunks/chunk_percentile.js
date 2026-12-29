import { CHANNELS, SampleRing, int, ok } from "./chunk_SampleRing.js";
import { WINDOW_SAMPLE_CAP } from "./chunk_WINDOW_SAMPLE_CAP.js";
export function percentile(_0x2cf1dc, _0x5a871d) {
  if (_0x2cf1dc.length === 0) {
    return 0;
  }
  const _0x266b62 = Math.ceil((_0x5a871d / 100) * _0x2cf1dc.length);
  return _0x2cf1dc[Math.min(_0x2cf1dc.length, Math.max(1, _0x266b62)) - 1];
}
export const ASR_LIVE_DEFAULT_PERIOD_S = 60;
export const ASR_LIVE_MIN_PERIOD_S = 10;
export const ASR_LIVE_MAX_PERIOD_S = 3600;
class WindowSamples {
  n = 0;
  first = new SampleRing(WINDOW_SAMPLE_CAP);
  final = new SampleRing(WINDOW_SAMPLE_CAP);
  paint = new SampleRing(WINDOW_SAMPLE_CAP);
  screen = new SampleRing(WINDOW_SAMPLE_CAP);
}
let lastFinalId = 0;
export class AsrLiveSampler {
  static PAINT_WAIT_MS = 5000;
  static CLOCK_SLACK_MS = 1000;
  static WINDOW_SAMPLE_CAP = WINDOW_SAMPLE_CAP;
  static PENDING_MAX = 64;
  w = new WindowSamples();
  windowStart;
  prev;
  totalN = 0;
  unclaimed = null;
  pending = new Map();
  ended = false;
  constructor(_0x5bd7e4, _0x4ed0c7) {
    this.windowStart = ok(_0x5bd7e4) ? _0x5bd7e4 : 0;
    this.prev = copyTotals(_0x4ed0c7);
  }
  onFirstSample(_0x14d36b) {
    if (this.ended || !ok(_0x14d36b) || _0x14d36b < 0) {
      return;
    }
    this.w.first.push(_0x14d36b);
  }
  onFinalArrived(_0x58e583, _0x56089f) {
    if (this.ended || !ok(_0x58e583)) {
      return;
    }
    this.w.n++;
    this.totalN++;
    const _0x52fa65 =
      ok(_0x56089f) && _0x56089f > 0 && _0x56089f <= _0x58e583
        ? _0x56089f
        : null;
    if (_0x52fa65 !== null) {
      this.w.final.push(_0x58e583 - _0x52fa65);
    }
    this.unclaimed = {
      arrivedAt: _0x58e583,
      tailAt: _0x52fa65,
    };
  }
  claimFinal(_0x420410) {
    const _0x244627 = this.unclaimed;
    this.unclaimed = null;
    if (!_0x244627 || this.ended) {
      return 0;
    }
    this.expire(ok(_0x420410) ? _0x420410 : _0x244627.arrivedAt);
    const _0x28b915 = ++lastFinalId;
    this.pending.set(_0x28b915, _0x244627);
    if (this.pending.size > AsrLiveSampler.PENDING_MAX) {
      this.pending.delete(this.pending.keys().next().value);
    }
    return _0x28b915;
  }
  onPaint(_0x411315, _0x20657f, _0x409da7) {
    if (
      this.ended ||
      !ok(_0x409da7) ||
      !Number.isInteger(_0x411315) ||
      _0x411315 <= 0 ||
      !ok(_0x20657f)
    ) {
      return false;
    }
    this.expire(_0x409da7);
    const _0x4ece9d = this.pending.get(_0x411315);
    if (!_0x4ece9d) {
      return false;
    }
    this.pending.delete(_0x411315);
    const _0x20e195 = _0x20657f - _0x4ece9d.arrivedAt;
    if (
      _0x20e195 < 0 ||
      _0x20e195 > AsrLiveSampler.PAINT_WAIT_MS ||
      _0x20657f > _0x409da7 + AsrLiveSampler.CLOCK_SLACK_MS
    ) {
      return false;
    }
    this.w.paint.push(_0x20e195);
    if (_0x4ece9d.tailAt !== null) {
      this.w.screen.push(_0x20657f - _0x4ece9d.tailAt);
    }
    return true;
  }
  closeWindow(_0x549848, _0xfcebb5) {
    if (this.ended || !ok(_0x549848)) {
      return null;
    }
    const _0x3e8ab8 = copyTotals(_0xfcebb5);
    const _0x55e0de = this.prev;
    this.prev = _0x3e8ab8;
    const _0x5bcdaa = this.w;
    this.w = new WindowSamples();
    const _0x14405b = int(_0x549848 - this.windowStart);
    this.windowStart = _0x549848;
    this.expire(_0x549848);
    const _0x49c080 = int(_0x3e8ab8.reconnects - _0x55e0de.reconnects);
    const _0x535f88 = int(_0x3e8ab8.downMs - _0x55e0de.downMs);
    if (_0x5bcdaa.n === 0 && _0x49c080 === 0 && _0x535f88 === 0) {
      return null;
    }
    const _0x35dc5f = {
      n: _0x5bcdaa.n,
      reconnects: _0x49c080,
      downMs: _0x535f88,
      secs: {
        direct: 0,
        proxy: 0,
        bridge: 0,
      },
    };
    putP(_0x35dc5f, "finalMs", _0x5bcdaa.final, true);
    putP(_0x35dc5f, "paintMs", _0x5bcdaa.paint, true);
    putP(_0x35dc5f, "screenMs", _0x5bcdaa.screen, true);
    putP(_0x35dc5f, "firstMs", _0x5bcdaa.first, false);
    const _0x1d5548 = {
      direct: 0,
      proxy: 0,
      bridge: 0,
    };
    for (const _0xf6a62d of CHANNELS) {
      _0x1d5548[_0xf6a62d] = Math.max(
        0,
        _0x3e8ab8.audioMs[_0xf6a62d] - _0x55e0de.audioMs[_0xf6a62d],
      );
      _0x35dc5f.secs[_0xf6a62d] = int(_0x1d5548[_0xf6a62d] / 1000);
    }
    const _0x5382b9 = _0x1d5548.direct + _0x1d5548.proxy + _0x1d5548.bridge;
    if (_0x5382b9 > 0) {
      const _0x2c88e4 = CHANNELS.reduce((_0x5689f5, _0x5e18f7) => {
        if (_0x1d5548[_0x5e18f7] > _0x1d5548[_0x5689f5]) {
          return _0x5e18f7;
        }
        return _0x5689f5;
      });
      _0x35dc5f.channel =
        _0x1d5548[_0x2c88e4] / _0x5382b9 >= 0.8 ? _0x2c88e4 : "mixed";
    }
    return {
      windowMs: _0x14405b,
      window: _0x35dc5f,
      total: {
        n: this.totalN,
        reconnects: int(_0x3e8ab8.reconnects),
        downMs: int(_0x3e8ab8.downMs),
      },
    };
  }
  end() {
    this.ended = true;
    this.unclaimed = null;
    this.pending.clear();
  }
  expire(_0x394537) {
    for (const [_0x50f09d, _0x1f328b] of this.pending) {
      if (_0x394537 - _0x1f328b.arrivedAt <= AsrLiveSampler.PAINT_WAIT_MS) {
        break;
      }
      this.pending.delete(_0x50f09d);
    }
  }
}
function copyTotals(_0x3d6a0b) {
  const _0x4d0eb8 = _0x3d6a0b?.audioMs;
  return {
    reconnects: ok(_0x3d6a0b?.reconnects) ? _0x3d6a0b.reconnects : 0,
    downMs: ok(_0x3d6a0b?.downMs) ? _0x3d6a0b.downMs : 0,
    audioMs: {
      direct: ok(_0x4d0eb8?.direct) ? _0x4d0eb8.direct : 0,
      proxy: ok(_0x4d0eb8?.proxy) ? _0x4d0eb8.proxy : 0,
      bridge: ok(_0x4d0eb8?.bridge) ? _0x4d0eb8.bridge : 0,
    },
  };
}
function putP(_0x32c334, _0x5c7924, _0x17b541, _0xc3b30a) {
  if (!_0x17b541.size) {
    return;
  }
  const _0x33f4cd = _0x17b541.sorted();
  const _0x412751 = _0x32c334;
  _0x412751[_0x5c7924 + "P50"] = int(percentile(_0x33f4cd, 50));
  _0x412751[_0x5c7924 + "P95"] = int(percentile(_0x33f4cd, 95));
  if (_0xc3b30a) {
    _0x412751[_0x5c7924 + "Max"] = int(_0x33f4cd[_0x33f4cd.length - 1]);
  }
}
const P_FIELDS = ["finalMs", "paintMs", "screenMs"]
  .flatMap((_0x3a078c) => [
    _0x3a078c + "P50",
    _0x3a078c + "P95",
    _0x3a078c + "Max",
  ])
  .concat(["firstMsP50", "firstMsP95"]);
export function buildBody(_0x219dfa, _0x1c8e08, _0x41c197) {
  const _0x59fa85 = _0x41c197.window;
  const _0x38d257 = {
    n: int(_0x41c197.window.n),
    reconnects: int(_0x41c197.window.reconnects),
    downMs: int(_0x41c197.window.downMs),
    secs: {
      direct: int(_0x41c197.window.secs?.direct),
      proxy: int(_0x41c197.window.secs?.proxy),
      bridge: int(_0x41c197.window.secs?.bridge),
    },
  };
  const _0x53083d = _0x38d257;
  for (const _0x4ecdb3 of P_FIELDS) {
    if (ok(_0x59fa85[_0x4ecdb3])) {
      _0x53083d[_0x4ecdb3] = int(_0x59fa85[_0x4ecdb3]);
    }
  }
  const _0x14dc99 = _0x41c197.window.channel;
  if (
    _0x14dc99 === "direct" ||
    _0x14dc99 === "proxy" ||
    _0x14dc99 === "bridge" ||
    _0x14dc99 === "mixed"
  ) {
    _0x38d257.channel = _0x14dc99;
  }
  return {
    v: 1,
    sessionId: int(_0x219dfa),
    seq: int(_0x1c8e08),
    windowMs: int(_0x41c197.windowMs),
    window: _0x38d257,
    total: {
      n: int(_0x41c197.total.n),
      reconnects: int(_0x41c197.total.reconnects),
      downMs: int(_0x41c197.total.downMs),
    },
  };
}
export function asrLiveVerdict(_0x307604) {
  if (!ok(_0x307604) || _0x307604 <= 0) {
    return "next";
  }
  if (_0x307604 >= 200 && _0x307604 < 300) {
    return "ok";
  }
  if (_0x307604 === 404 || _0x307604 === 405) {
    return "older";
  }
  if (_0x307604 >= 400 && _0x307604 < 500) {
    return "stop";
  }
  return "next";
}
