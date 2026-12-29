import { VoicedLevel } from "./chunk_VOICED_LEVEL.js";
import {
  ASR_LIVE_DEFAULT_PERIOD_S,
  ASR_LIVE_MAX_PERIOD_S,
  ASR_LIVE_MIN_PERIOD_S,
  asrLiveVerdict,
  buildBody,
  percentile,
} from "./chunk_percentile.js";
import { SampleRing } from "./chunk_SampleRing.js";
import { stateOf } from "./chunk_WINDOW_SAMPLE_CAP.js";
export const MODEL_TIER_MAP = {
  flash: {
    model: "qwen3.5-flash",
    provider: "dashscope",
  },
  plus: {
    model: "qwen3.5-plus-2026-04-20",
    provider: "dashscope",
  },
  max: {
    model: "qwen3.5-plus-2026-04-20",
    provider: "dashscope",
  },
  deepseek: {
    model: "deepseek-v4-flash",
    provider: "deepseek",
  },
};
export function tokenUsageOf(_0x454cde, _0x5b701a) {
  return {
    prompt_tokens: _0x454cde.prompt_tokens ?? 0,
    completion_tokens: _0x454cde.completion_tokens ?? 0,
    total_tokens: _0x454cde.total_tokens ?? 0,
    model: _0x5b701a,
    ...(_0x454cde.estimated === true
      ? {
          estimated: true,
        }
      : {}),
  };
}
export const bodyLog = (_0x338425) => (_0x1261c0) =>
  console.warn("[AiBody] " + _0x338425 + ": " + _0x1261c0);
export const STREAM_IDLE_MS = 20000;
const ok$1 = (_0xe147a1) =>
  typeof _0xe147a1 === "number" && Number.isFinite(_0xe147a1);
const hasOwn = (_0x4c8a96, _0x274fa7) =>
  typeof _0x274fa7 === "string" &&
  Object.prototype.hasOwnProperty.call(_0x4c8a96, _0x274fa7);
function positive(_0x2c378d, _0x53e6db) {
  const _0x40630e = {};
  let _0x590e96 = false;
  for (const _0x495cfb of Object.keys(_0x2c378d)) {
    const _0x4cfeed = Math.min(Math.round(_0x2c378d[_0x495cfb]), _0x53e6db);
    if (_0x4cfeed > 0) {
      _0x40630e[_0x495cfb] = _0x4cfeed;
      _0x590e96 = true;
    }
  }
  if (_0x590e96) {
    return _0x40630e;
  } else {
    return undefined;
  }
}
class RouteCounts {
  static COUNT_MAX = 100000;
  static MS_MAX = 86400000;
  static PONG_SAMPLES = 500;
  primaryLeft = {
    stallProbe: 0,
    stallPlain: 0,
    backpressure: 0,
    drop: 0,
    quietRedialFail: 0,
  };
  counts = {
    quietRedials: 0,
    reLostWithin5m: 0,
    silentParks: 0,
    dialTimeouts: 0,
    slowDials: 0,
  };
  returns = {
    tried: 0,
    ok: 0,
    failed: 0,
    capped: 0,
  };
  probes = {
    sent: 0,
    answered: 0,
    skippedBackpressure: 0,
  };
  shadow = {
    probeLoudMs: 0,
    probeVoicedMs: 0,
    probeNoVoice: 0,
    leftLoudMs: 0,
    leftVoicedMs: 0,
    leftNoVoice: 0,
    maxLoudMs: 0,
  };
  drops = {};
  pongs = {};
  awayMs = 0;
  awaySince = null;
  silentParkedMs = 0;
  silentSince = null;
  away(_0x18095e, _0x22d99b) {
    if (_0x22d99b && this.awaySince === null) {
      this.awaySince = _0x18095e;
    }
    if (!_0x22d99b && this.awaySince !== null) {
      this.awayMs += Math.max(0, _0x18095e - this.awaySince);
      this.awaySince = null;
    }
  }
  sourcePark(_0x271516, _0x5eb09f) {
    if (_0x5eb09f && this.silentSince === null) {
      this.counts.silentParks++;
      this.silentSince = _0x271516;
    }
    if (!_0x5eb09f && this.silentSince !== null) {
      this.silentParkedMs += Math.max(0, _0x271516 - this.silentSince);
      this.silentSince = null;
    }
  }
  drop(_0x7ad2d1, _0x5984fa, _0x57bc47, _0x153730) {
    const _0x3c5ea0 = (this.drops[_0x7ad2d1] ||= {});
    _0x3c5ea0[_0x5984fa] = (_0x3c5ea0[_0x5984fa] || 0) + 1;
    if (_0x57bc47) {
      _0x3c5ea0.parked = (_0x3c5ea0.parked || 0) + 1;
    }
    if (_0x153730 && _0x5984fa === "bp") {
      _0x3c5ea0.dead = (_0x3c5ea0.dead || 0) + 1;
    }
  }
  pong(_0x42154d, _0x44ef95) {
    const _0x4057aa = (this.pongs[_0x42154d] ||= new SampleRing(
      RouteCounts.PONG_SAMPLES,
    ));
    _0x4057aa.push(Math.min(_0x44ef95, 600000));
  }
  snapshot(_0x5e3de3) {
    const _0x4a3ad3 = RouteCounts;
    const _0x53c05f = {};
    const _0x3fee95 = positive(this.primaryLeft, _0x4a3ad3.COUNT_MAX);
    if (_0x3fee95) {
      _0x53c05f.primaryLeft = _0x3fee95;
    }
    Object.assign(_0x53c05f, positive(this.counts, _0x4a3ad3.COUNT_MAX));
    const _0x4019c3 = positive(this.returns, _0x4a3ad3.COUNT_MAX);
    if (_0x4019c3) {
      _0x53c05f.returns = _0x4019c3;
    }
    const _0x3be361 = Math.min(
      Math.round(
        this.awayMs +
          (this.awaySince !== null
            ? Math.max(0, _0x5e3de3 - this.awaySince)
            : 0),
      ),
      _0x4a3ad3.MS_MAX,
    );
    if (_0x3be361 > 0) {
      _0x53c05f.awayMs = _0x3be361;
    }
    const _0x28fc3a = Math.min(
      Math.round(
        this.silentParkedMs +
          (this.silentSince !== null
            ? Math.max(0, _0x5e3de3 - this.silentSince)
            : 0),
      ),
      _0x4a3ad3.MS_MAX,
    );
    if (_0x28fc3a > 0) {
      _0x53c05f.silentParkedMs = _0x28fc3a;
    }
    const _0x5e49d8 = positive(this.probes, _0x4a3ad3.COUNT_MAX);
    if (_0x5e49d8) {
      _0x53c05f.probes = _0x5e49d8;
    }
    const _0x58ea25 = this.shadow;
    const _0x573469 = {
      ...positive(
        {
          probeNoVoice: _0x58ea25.probeNoVoice,
          leftNoVoice: _0x58ea25.leftNoVoice,
        },
        _0x4a3ad3.COUNT_MAX,
      ),
      ...positive(
        {
          probeLoudMs: _0x58ea25.probeLoudMs,
          probeVoicedMs: _0x58ea25.probeVoicedMs,
          leftLoudMs: _0x58ea25.leftLoudMs,
          leftVoicedMs: _0x58ea25.leftVoicedMs,
          maxLoudMs: _0x58ea25.maxLoudMs,
        },
        _0x4a3ad3.MS_MAX,
      ),
    };
    if (Object.keys(_0x573469).length) {
      _0x53c05f.shadow = _0x573469;
    }
    const _0x2e9236 = {};
    for (const _0x46fe5a of Object.keys(this.drops)) {
      if (false) {
        const _0x3ee102 = _0x182137 - _0x22e82c;
        if (_0x3ee102 < 2) {
          return 0;
        }
        let _0x4c7c08 = 0;
        let _0x1f8971 = 0;
        for (let _0x573835 = 0; _0x573835 < _0x3ee102; _0x573835++) {
          _0x4c7c08 += _0x5a8128[_0x4fa3cd + _0x573835];
          _0x1f8971 += _0x21bc6a[_0xd22193 + _0x18827c + _0x573835];
        }
        _0x4c7c08 /= _0x3ee102;
        _0x1f8971 /= _0x3ee102;
        let _0x5ec978 = 0;
        let _0x284aa2 = 0;
        let _0x2611fb = 0;
        for (let _0x1c1d6c = 0; _0x1c1d6c < _0x3ee102; _0x1c1d6c++) {
          const _0x470ba9 = _0xaaff98[_0x443e7a + _0x1c1d6c] - _0x4c7c08;
          const _0x33530e =
            _0x5a1dc0[_0x318cc3 + _0x2deee9 + _0x1c1d6c] - _0x1f8971;
          _0x5ec978 += _0x470ba9 * _0x33530e;
          _0x284aa2 += _0x470ba9 * _0x470ba9;
          _0x2611fb += _0x33530e * _0x33530e;
        }
        if (_0x284aa2 > 0 && _0x2611fb > 0) {
          return _0x5ec978 / _0x570bb4.sqrt(_0x284aa2 * _0x2611fb);
        } else {
          return 0;
        }
      } else {
        const _0x2f3260 = positive(this.drops[_0x46fe5a], _0x4a3ad3.COUNT_MAX);
        if (_0x2f3260) {
          _0x2e9236[_0x46fe5a] = _0x2f3260;
        }
      }
    }
    if (Object.keys(_0x2e9236).length) {
      _0x53c05f.drops = _0x2e9236;
    }
    const _0x5012d8 = {};
    for (const _0xdc1bef of Object.keys(this.pongs)) {
      const _0x4909dd = this.pongs[_0xdc1bef].sorted();
      if (_0x4909dd.length) {
        _0x5012d8[_0xdc1bef] = {
          p50: Math.round(percentile(_0x4909dd, 50)),
          p95: Math.round(percentile(_0x4909dd, 95)),
        };
      }
    }
    if (Object.keys(_0x5012d8).length) {
      _0x53c05f.pong = _0x5012d8;
    }
    if (Object.keys(_0x53c05f).length) {
      return _0x53c05f;
    } else {
      return undefined;
    }
  }
}
const ROUTES$1 = new Set(["primary", "ds", "proxy", "bridge"]);
const SOCKET_ENDS = new Set([
  "1000",
  "1006",
  "1007",
  "1011",
  "other",
  "bp",
  "stall",
  "ct",
]);
class SilenceCounts {
  static REOPEN_MS_MAX = 600000;
  closedForSilence = 0;
  reopenedOnInput = 0;
  reopenedOnDemand = 0;
  reopenFails = 0;
  reopenedNoText = 0;
  nearMissWhileClosed = 0;
  closedMs = 0;
  closedSince = null;
  reopenAt = null;
  reopenedSinceClose = false;
  reopenMs = new SampleRing(500);
  get isClosed() {
    return this.closedSince !== null;
  }
  closed(_0x30f05f, _0xe1a22b) {
    this.closedForSilence++;
    if (this.reopenedSinceClose && !_0xe1a22b) {
      this.reopenedNoText++;
    }
    this.reopenedSinceClose = false;
    this.closedSince = _0x30f05f;
    this.reopenAt = null;
  }
  reopening(_0x23bdef, _0x29044f) {
    if (_0x29044f === "demand") {
      this.reopenedOnDemand++;
    } else {
      this.reopenedOnInput++;
    }
    if (this.closedSince !== null) {
      this.closedMs += Math.max(0, _0x23bdef - this.closedSince);
    }
    this.closedSince = null;
    this.reopenAt = _0x23bdef;
    this.reopenedSinceClose = true;
  }
  reopened(_0x3126a0) {
    if (this.reopenAt === null) {
      return;
    }
    this.reopenMs.push(
      Math.min(
        SilenceCounts.REOPEN_MS_MAX,
        Math.max(0, _0x3126a0 - this.reopenAt),
      ),
    );
    this.reopenAt = null;
  }
  snapshot(_0x430873) {
    let _0x5ce17f = this.closedMs;
    if (this.closedSince !== null) {
      _0x5ce17f += Math.max(0, _0x430873 - this.closedSince);
    }
    const _0x2dee6f = {
      closedForSilence: this.closedForSilence,
      reopenedOnInput: this.reopenedOnInput,
      reopenedOnDemand: this.reopenedOnDemand,
      reopenFails: this.reopenFails,
      reopenedNoText: this.reopenedNoText,
      nearMissWhileClosed: this.nearMissWhileClosed,
      silenceClosedSec: Math.round(_0x5ce17f / 1000),
    };
    if (this.reopenMs.size) {
      const _0x96cd19 = this.reopenMs.sorted();
      _0x2dee6f.reopenMsP50 = Math.round(percentile(_0x96cd19, 50));
      _0x2dee6f.reopenMsMax = Math.round(_0x96cd19[_0x96cd19.length - 1]);
    }
    return _0x2dee6f;
  }
}
export class AsrStatsCollector {
  constructor(_0x52c7bb, _0x210b93) {
    this.startedAt = _0x52c7bb;
    const _0x2c02db = _0x210b93?.gapMs;
    this.gapMs =
      ok$1(_0x2c02db) && _0x2c02db > 0 ? _0x2c02db : AsrStatsCollector.GAP_MS;
  }
  static GAP_MS = 600;
  static MAX_START_LAG_MS = 3000;
  static MAX_RUN_LEAD_MS = 10000;
  static BACKLOG_SLACK_MS = 1000;
  static BACKLOG_DRAIN = 2;
  static MAX_SAMPLE_MS = 60000;
  static SAMPLE_CAP = 2000;
  static MAX_SEGMENTS = 4;
  static RUN_HISTORY = 32;
  gapMs;
  endedAt = 0;
  up = false;
  everUp = false;
  downSince = 0;
  lastDownPlanned = false;
  idleParked = false;
  downMs = 0;
  reconnects = 0;
  channel = null;
  audioMs = {
    direct: 0,
    proxy: 0,
    bridge: 0,
  };
  level = new VoicedLevel();
  cur = null;
  closed = [];
  backlog = 0;
  backlogAt = 0;
  segs = [];
  n = 0;
  firstMs = new SampleRing(AsrStatsCollector.SAMPLE_CAP);
  finalMs = new SampleRing(AsrStatsCollector.SAMPLE_CAP);
  classifyMs = new SampleRing(AsrStatsCollector.SAMPLE_CAP);
  classifyN = 0;
  turn = {
    verdicts: {
      new: 0,
      inc: 0,
      cont: 0,
    },
    spec: {
      started: 0,
      released: 0,
      aborted: 0,
      restarted: 0,
      abortedPromptTokens: 0,
    },
  };
  soft = {
    received: 0,
    cancelled: 0,
    matched: 0,
    used: 0,
  };
  turnFilterOn = false;
  filtered = 0;
  corpus = null;
  silence = null;
  route = new RouteCounts();
  live = null;
  sessionEnd(_0x5b51c5) {
    if (this.endedAt || !ok$1(_0x5b51c5)) {
      return;
    }
    this.endedAt = Math.max(_0x5b51c5, this.startedAt);
  }
  onSocketUp(_0x15ad24, _0x117bed) {
    if (this.endedAt || !ok$1(_0x15ad24)) {
      return;
    }
    this.channel =
      _0x117bed === "proxy" || _0x117bed === "bridge" ? _0x117bed : "direct";
    this.idleParked = false;
    this.route.sourcePark(_0x15ad24, false);
    this.forgetSocket();
    if (this.up) {
      return;
    }
    this.up = true;
    if (this.everUp) {
      this.downMs += Math.max(0, _0x15ad24 - this.downSince);
      if (!this.lastDownPlanned) {
        this.reconnects++;
      }
    }
    this.everUp = true;
  }
  onSocketDown(_0x29713f, _0x46169a) {
    if (this.endedAt || !ok$1(_0x29713f)) {
      return;
    }
    this.forgetSocket();
    if (!this.up) {
      return;
    }
    this.up = false;
    this.channel = null;
    this.downSince = _0x29713f;
    this.lastDownPlanned = _0x46169a === true;
  }
  onIdle(_0xff1747, _0x363031, _0x357873) {
    if (this.endedAt || !ok$1(_0xff1747)) {
      return;
    }
    if (
      _0x357873 === "source" &&
      _0x363031 === true &&
      !this.idleParked &&
      !this.up &&
      this.everUp
    ) {
      this.downMs += Math.max(0, _0xff1747 - this.downSince);
    }
    this.idleParked = _0x363031 === true;
    if (_0x357873 === "source") {
      this.route.sourcePark(_0xff1747, _0x363031 === true);
    }
    if (!_0x363031 && !this.up) {
      this.downSince = _0xff1747;
    }
  }
  onAudioSent(_0x12b971, _0x5ad787, _0x53265c) {
    if (
      this.endedAt ||
      !ok$1(_0x12b971) ||
      _0x12b971 <= 0 ||
      !ok$1(_0x5ad787) ||
      !ok$1(_0x53265c)
    ) {
      return;
    }
    if (this.channel) {
      this.audioMs[this.channel] += _0x12b971;
    }
    this.backlog = this.backlogNow(_0x53265c) + _0x12b971;
    this.backlogAt = _0x53265c;
    if (!this.level.observe(_0x5ad787)) {
      return;
    }
    const _0x28ea73 = this.cur;
    if (_0x28ea73 && _0x53265c - _0x28ea73.end < this.gapMs) {
      _0x28ea73.end = Math.max(_0x28ea73.end, _0x53265c);
      return;
    }
    if (_0x28ea73) {
      this.closed.push(_0x28ea73);
      if (this.closed.length > AsrStatsCollector.RUN_HISTORY) {
        this.closed.shift();
      }
    }
    this.cur = {
      start: _0x53265c,
      end: _0x53265c,
      anchored: false,
      used: false,
    };
  }
  onSpeechStarted(_0x45542f) {
    if (this.endedAt || !ok$1(_0x45542f)) {
      return;
    }
    const _0x45cd94 = this.cur;
    const _0x2287c2 =
      !!_0x45cd94 &&
      !_0x45cd94.anchored &&
      !_0x45cd94.used &&
      _0x45542f - _0x45cd94.end <= AsrStatsCollector.MAX_START_LAG_MS &&
      _0x45542f - _0x45cd94.start <= AsrStatsCollector.MAX_RUN_LEAD_MS &&
      this.backlogNow(_0x45542f) <= AsrStatsCollector.BACKLOG_SLACK_MS;
    if (_0x2287c2) {
      _0x45cd94.anchored = true;
    }
    this.segs.push({
      run: _0x2287c2 ? _0x45cd94 : null,
      firstOpen: _0x2287c2,
      stopped: false,
      tail: 0,
      counted: false,
    });
    if (this.segs.length > AsrStatsCollector.MAX_SEGMENTS) {
      this.segs.shift();
    }
  }
  onSpeechStopped(_0xf7c7) {
    if (this.endedAt || !ok$1(_0xf7c7)) {
      return;
    }
    const _0x21302b = this.segs.find((_0x3075c8) => !_0x3075c8.stopped);
    if (!_0x21302b) {
      return;
    }
    _0x21302b.stopped = true;
    _0x21302b.tail = this.tailOf(_0x21302b, _0xf7c7);
    this.consumeRuns(_0xf7c7);
  }
  onPartial(_0x3938c8) {
    if (this.endedAt || !ok$1(_0x3938c8) || this.segs.length === 0) {
      return;
    }
    if (this.segs.length > 1) {
      for (const _0x3b3004 of this.segs) {
        _0x3b3004.firstOpen = false;
      }
      return;
    }
    const _0x4963aa = this.segs[0];
    if (!_0x4963aa.firstOpen || !_0x4963aa.run) {
      return;
    }
    _0x4963aa.firstOpen = false;
    const _0x6b7924 = _0x3938c8 - _0x4963aa.run.start;
    if (this.addSample(this.firstMs, _0x6b7924)) {
      this.count(_0x4963aa);
      this.tapLive((_0x4f23b7) => _0x4f23b7.onFirstSample(_0x6b7924));
    }
  }
  onFinal(_0x1d8390, _0x5dd670) {
    if (this.endedAt || !ok$1(_0x1d8390)) {
      return;
    }
    const _0x58d7d4 = this.closeSegment(_0x1d8390, _0x5dd670);
    if (_0x5dd670 === true) {
      this.tapLive((_0x1ec85c) =>
        _0x1ec85c.onFinalArrived(_0x1d8390, _0x58d7d4 > 0 ? _0x58d7d4 : null),
      );
    }
  }
  closeSegment(_0x2a7423, _0x105c90) {
    if (this.segs.length === 0) {
      return 0;
    }
    const _0xe41969 = [];
    this.segs.forEach((_0x57c99c, _0x53c405) => {
      if (_0x57c99c.stopped) {
        _0xe41969.push(_0x53c405);
      }
    });
    if (!_0xe41969.length) {
      this.consumeRuns(_0x2a7423);
    }
    if (!_0x105c90) {
      this.segs.splice(_0xe41969.length ? _0xe41969[0] : 0, 1);
      return 0;
    }
    let _0x6e97a3;
    if (_0xe41969.length === 1 && _0xe41969[0] === 0) {
      _0x6e97a3 = this.segs.shift();
    } else if (_0xe41969.length === 0 && this.segs.length === 1) {
      _0x6e97a3 = this.segs.shift();
      if (_0x6e97a3) {
        _0x6e97a3.tail = this.tailOf(_0x6e97a3, _0x2a7423);
      }
    } else {
      if (_0xe41969.length) {
        this.segs = this.segs.filter((_0x183793) => !_0x183793.stopped);
      } else {
        this.segs.shift();
      }
      return 0;
    }
    if (
      _0x6e97a3 &&
      _0x6e97a3.tail > 0 &&
      this.addSample(this.finalMs, _0x2a7423 - _0x6e97a3.tail)
    ) {
      this.count(_0x6e97a3);
      return _0x6e97a3.tail;
    }
    return 0;
  }
  onClassify(_0x1fa8bd) {
    if (this.endedAt || !ok$1(_0x1fa8bd)) {
      return;
    }
    if (this.addSample(this.classifyMs, _0x1fa8bd)) {
      this.classifyN++;
    }
  }
  setGapMs(_0x3d87de) {
    if (ok$1(_0x3d87de) && _0x3d87de > 0) {
      this.gapMs = _0x3d87de;
    }
  }
  onTurnVerdict(_0x26122c) {
    if (this.endedAt) {
      return;
    }
    const _0x388e05 = this.turn.verdicts;
    if (_0x26122c === "NEW") {
      _0x388e05.new++;
    } else if (_0x26122c === "INCOMPLETE") {
      _0x388e05.inc++;
    } else if (_0x26122c === "CONTINUATION") {
      _0x388e05.cont++;
    }
  }
  onSpecStarted() {
    if (!this.endedAt) {
      this.turn.spec.started++;
    }
  }
  onSpecReleased() {
    if (!this.endedAt) {
      this.turn.spec.released++;
    }
  }
  onSpecAborted(_0x49fddb, _0x161af3) {
    if (this.endedAt) {
      return;
    }
    const _0x235605 = this.turn.spec;
    _0x235605.aborted++;
    if (_0x49fddb === true) {
      _0x235605.restarted++;
    }
    if (ok$1(_0x161af3) && _0x161af3 > 0) {
      _0x235605.abortedPromptTokens += Math.round(_0x161af3);
    }
  }
  onSoftFinal(_0x1b3b0f) {
    if (!this.endedAt) {
      this.soft[_0x1b3b0f]++;
    }
  }
  setCorpus(_0xbcca75, _0x5690f9) {
    if (this.endedAt) {
      return;
    }
    const _0x1173dd =
      ok$1(_0x5690f9) && _0x5690f9 > 0 && _0xbcca75 === true
        ? Math.round(_0x5690f9)
        : 0;
    this.corpus = {
      on: _0x1173dd > 0 ? 1 : 0,
      terms: _0x1173dd,
      dropsSilence: 0,
      dropsCorpus: 0,
    };
  }
  onCorpusDrop(_0x15b470) {
    if (this.endedAt) {
      return;
    }
    if (!this.corpus && _0x15b470 === "corpus") {
      this.corpus = {
        on: 0,
        terms: 0,
        dropsSilence: 0,
        dropsCorpus: 0,
      };
    }
    const _0x52b483 = this.corpus;
    if (!_0x52b483) {
      return;
    }
    if (_0x15b470 === "silence") {
      _0x52b483.dropsSilence++;
    } else if (_0x15b470 === "corpus") {
      _0x52b483.dropsCorpus++;
    }
  }
  setTurnFilter(_0x3beb1c) {
    if (!this.endedAt) {
      this.turnFilterOn = _0x3beb1c === true;
    }
  }
  onTurnFiltered() {
    if (!this.endedAt && this.turnFilterOn) {
      this.filtered++;
    }
  }
  setSilence(_0x17f838) {
    if (this.endedAt || !ok$1(_0x17f838) || _0x17f838 <= 0) {
      return;
    }
    this.silence = {
      afterSec: Math.round(_0x17f838),
      main: new SilenceCounts(),
      mic: null,
    };
  }
  silenceSink(_0xd30b94) {
    const _0x492d65 = this.silence;
    if (!_0x492d65) {
      return null;
    }
    const _0x2b12e5 = _0xd30b94 !== "mic";
    const _0x458aef = _0x2b12e5
      ? _0x492d65.main
      : (_0x492d65.mic ||= new SilenceCounts());
    return {
      onSilenceClosed: (_0x25d203, _0xa8652c) => {
        if (this.endedAt || !ok$1(_0x25d203)) {
          return;
        }
        _0x458aef.closed(_0x25d203, _0xa8652c === true);
        if (!_0x2b12e5) {
          return;
        }
        this.forgetSocket();
        if (!this.up) {
          return;
        }
        this.up = false;
        this.channel = null;
        this.downSince = _0x25d203;
        this.lastDownPlanned = true;
      },
      onSilenceReopening: (_0x3aa4ee, _0x2c3062) => {
        if (this.endedAt || !ok$1(_0x3aa4ee)) {
          return;
        }
        _0x458aef.reopening(
          _0x3aa4ee,
          _0x2c3062 === "demand" ? "demand" : "input",
        );
        if (_0x2b12e5 && !this.up) {
          this.downSince = _0x3aa4ee;
        }
      },
      onSilenceReopened: (_0x4bf122) => {
        if (!this.endedAt && ok$1(_0x4bf122)) {
          _0x458aef.reopened(_0x4bf122);
        }
      },
      onSilenceReopenFailed: (_0x1b72f6) => {
        if (!this.endedAt && ok$1(_0x1b72f6)) {
          _0x458aef.reopenFails++;
        }
      },
      onSilenceNearMiss: (_0xde58cd) => {
        if (!this.endedAt && ok$1(_0xde58cd)) {
          _0x458aef.nearMissWhileClosed++;
        }
      },
    };
  }
  onPrimaryLeft(_0x25d361, _0x133777) {
    if (this.endedAt || !hasOwn(this.route.primaryLeft, _0x25d361)) {
      return;
    }
    this.route.primaryLeft[_0x25d361]++;
    if (_0x133777 === true) {
      this.route.counts.reLostWithin5m++;
    }
  }
  onPrimaryQuietRedial() {
    if (!this.endedAt) {
      this.route.counts.quietRedials++;
    }
  }
  onPrimaryReturn(_0x562586) {
    if (!this.endedAt && hasOwn(this.route.returns, _0x562586)) {
      this.route.returns[_0x562586]++;
    }
  }
  onPrimaryAway(_0xcf3063, _0x2cdf88) {
    if (!this.endedAt && ok$1(_0xcf3063)) {
      this.route.away(_0xcf3063, _0x2cdf88 === true);
    }
  }
  onStallProbe(_0x2fd6d7) {
    if (this.endedAt) {
      return;
    }
    const _0x15476b = this.route.probes;
    if (_0x2fd6d7 === "sent") {
      _0x15476b.sent++;
    } else if (_0x2fd6d7 === "answered") {
      _0x15476b.answered++;
    } else if (_0x2fd6d7 === "skipped") {
      _0x15476b.skippedBackpressure++;
    }
  }
  onStallWindow(_0x34af40, _0x335632, _0x3715c8, _0x2f6e07) {
    if (
      this.endedAt ||
      !ok$1(_0x335632) ||
      !ok$1(_0x3715c8) ||
      _0x335632 < 0 ||
      _0x3715c8 < 0
    ) {
      return;
    }
    const _0x592979 = this.route.shadow;
    if (_0x34af40 === "probe") {
      _0x592979.probeLoudMs += _0x335632;
      _0x592979.probeVoicedMs += _0x3715c8;
      if (_0x2f6e07 === true) {
        _0x592979.probeNoVoice++;
      }
    } else if (_0x34af40 === "abandon") {
      _0x592979.leftLoudMs += _0x335632;
      _0x592979.leftVoicedMs += _0x3715c8;
      if (_0x2f6e07 === true) {
        _0x592979.leftNoVoice++;
      }
    }
  }
  onLoudUnanswered(_0x33ee1d) {
    if (
      !this.endedAt &&
      ok$1(_0x33ee1d) &&
      _0x33ee1d > this.route.shadow.maxLoudMs
    ) {
      this.route.shadow.maxLoudMs = _0x33ee1d;
    }
  }
  onSocketEnd(_0x1b4ad4, _0x4ed9c2, _0x4b2d2a, _0x29170d) {
    if (
      this.endedAt ||
      !ROUTES$1.has(_0x1b4ad4) ||
      !SOCKET_ENDS.has(_0x4ed9c2)
    ) {
      return;
    }
    this.route.drop(
      _0x1b4ad4,
      _0x4ed9c2,
      _0x4b2d2a === true,
      _0x29170d === true,
    );
  }
  onPong(_0xc87358, _0x59a6c2) {
    if (
      !this.endedAt &&
      ROUTES$1.has(_0xc87358) &&
      ok$1(_0x59a6c2) &&
      _0x59a6c2 >= 0
    ) {
      this.route.pong(_0xc87358, _0x59a6c2);
    }
  }
  onDial(_0x26fbf8) {
    if (this.endedAt) {
      return;
    }
    if (_0x26fbf8 === "timeout") {
      this.route.counts.dialTimeouts++;
    } else if (_0x26fbf8 === "slowOk") {
      this.route.counts.slowDials++;
    }
  }
  snapshot(_0x53a35e) {
    const _0x1f5f70 =
      this.endedAt || (ok$1(_0x53a35e) ? _0x53a35e : this.startedAt);
    const _0x25496d = {
      v: 1,
    };
    if (this.everUp) {
      _0x25496d.n = this.n;
      _0x25496d.reconnects = this.reconnects;
      _0x25496d.downMs = Math.round(this.downAt(_0x1f5f70));
    }
    if (this.firstMs.size) {
      const _0x177423 = this.firstMs.sorted();
      _0x25496d.firstMsP50 = Math.round(percentile(_0x177423, 50));
      _0x25496d.firstMsP95 = Math.round(percentile(_0x177423, 95));
    }
    if (this.finalMs.size) {
      const _0x38b29e = this.finalMs.sorted();
      _0x25496d.finalMsP50 = Math.round(percentile(_0x38b29e, 50));
      _0x25496d.finalMsP95 = Math.round(percentile(_0x38b29e, 95));
    }
    const _0x49e9cc = this.audioMs;
    const _0x92349d = _0x49e9cc.direct + _0x49e9cc.proxy + _0x49e9cc.bridge;
    if (_0x92349d > 0) {
      _0x25496d.secs = {
        direct: Math.round(_0x49e9cc.direct / 1000),
        proxy: Math.round(_0x49e9cc.proxy / 1000),
        bridge: Math.round(_0x49e9cc.bridge / 1000),
      };
      const _0x55322a = ["direct", "proxy", "bridge"].reduce(
        (_0x4c7eed, _0x11cb74) => {
          if (_0x49e9cc[_0x11cb74] > _0x49e9cc[_0x4c7eed]) {
            return _0x11cb74;
          }
          return _0x4c7eed;
        },
      );
      _0x25496d.channel =
        _0x49e9cc[_0x55322a] / _0x92349d >= 0.8 ? _0x55322a : "mixed";
    }
    if (this.classifyN > 0 || this.everUp) {
      _0x25496d.classifyN = this.classifyN;
    }
    if (this.classifyMs.size) {
      const _0x3e31d7 = this.classifyMs.sorted();
      _0x25496d.classifyMsP50 = Math.round(percentile(_0x3e31d7, 50));
      _0x25496d.classifyMsP95 = Math.round(percentile(_0x3e31d7, 95));
    }
    const _0x50e193 = this.turn.verdicts;
    const _0x4f3693 = this.turn.spec;
    if (
      _0x50e193.new +
        _0x50e193.inc +
        _0x50e193.cont +
        _0x4f3693.started +
        _0x4f3693.released +
        _0x4f3693.aborted +
        _0x4f3693.restarted +
        _0x4f3693.abortedPromptTokens >
        0 ||
      this.turnFilterOn ||
      this.soft.received > 0
    ) {
      _0x25496d.turn = {
        verdicts: {
          ..._0x50e193,
        },
        spec: {
          ..._0x4f3693,
        },
      };
      if (this.turnFilterOn) {
        _0x25496d.turn.filtered = this.filtered;
      }
      if (this.soft.received > 0) {
        _0x25496d.turn.soft = {
          ...this.soft,
        };
      }
    }
    if (this.corpus) {
      _0x25496d.corpus = {
        ...this.corpus,
      };
    }
    if (this.silence) {
      const _0x2b40c3 = this.silence;
      _0x25496d.silence = {
        afterSec: _0x2b40c3.afterSec,
        ..._0x2b40c3.main.snapshot(_0x1f5f70),
      };
      if (_0x2b40c3.mic) {
        _0x25496d.silence.mic = _0x2b40c3.mic.snapshot(_0x1f5f70);
      }
    }
    const _0x273962 = this.route.snapshot(_0x1f5f70);
    if (_0x273962) {
      _0x25496d.route = _0x273962;
    }
    if (Object.keys(_0x25496d).length > 1) {
      return _0x25496d;
    } else {
      return null;
    }
  }
  liveTotals(_0x4195a8) {
    const _0x51d0f1 =
      this.endedAt || (ok$1(_0x4195a8) ? _0x4195a8 : this.startedAt);
    return {
      reconnects: this.reconnects,
      downMs: this.everUp ? this.downAt(_0x51d0f1) : 0,
      audioMs: {
        ...this.audioMs,
      },
    };
  }
  downAt(_0x31124f) {
    let _0x5ef0b6 = this.downMs;
    if (!this.up && !this.silence?.main.isClosed && !this.idleParked) {
      _0x5ef0b6 += Math.max(0, _0x31124f - this.downSince);
    }
    return _0x5ef0b6;
  }
  tapLive(_0x17e28d) {
    const _0x25b78b = this.live;
    if (!_0x25b78b) {
      return;
    }
    try {
      _0x17e28d(_0x25b78b);
    } catch {}
  }
  addSample(_0x42e823, _0x23de9a) {
    if (
      !ok$1(_0x23de9a) ||
      _0x23de9a < 0 ||
      _0x23de9a > AsrStatsCollector.MAX_SAMPLE_MS
    ) {
      return false;
    }
    _0x42e823.push(_0x23de9a);
    return true;
  }
  forgetSocket() {
    this.segs = [];
    this.cur = null;
    this.closed = [];
    this.backlog = 0;
    this.backlogAt = 0;
  }
  backlogNow(_0x27bded) {
    return Math.max(
      0,
      this.backlog -
        Math.max(0, _0x27bded - this.backlogAt) *
          AsrStatsCollector.BACKLOG_DRAIN,
    );
  }
  consumeRuns(_0x873c4) {
    const _0x4f377d = _0x873c4 - this.gapMs;
    for (const _0x569fd8 of this.closed) {
      if (_0x569fd8.end <= _0x4f377d) {
        _0x569fd8.used = true;
      }
    }
    if (this.cur && this.cur.end <= _0x4f377d) {
      this.cur.used = true;
    }
  }
  count(_0x20cbcf) {
    if (_0x20cbcf.counted) {
      return;
    }
    _0x20cbcf.counted = true;
    this.n++;
  }
  tailOf(_0x271371, _0x3e8a4f) {
    if (!_0x271371.run) {
      return 0;
    }
    const _0x1bc3a0 = this.cur ? [...this.closed, this.cur] : [...this.closed];
    const _0x122e67 = _0x1bc3a0.indexOf(_0x271371.run);
    if (_0x122e67 < 0) {
      return 0;
    }
    const _0x3c8dd0 = [_0x271371.run];
    for (
      let _0x327d60 = _0x122e67 + 1;
      _0x327d60 < _0x1bc3a0.length;
      _0x327d60++
    ) {
      if (_0x1bc3a0[_0x327d60].anchored) {
        break;
      }
      _0x3c8dd0.push(_0x1bc3a0[_0x327d60]);
    }
    let _0x45c31b = _0x3c8dd0[_0x3c8dd0.length - 1];
    if (_0x3c8dd0.length > 1 && _0x3e8a4f - _0x45c31b.end < this.gapMs) {
      _0x45c31b = _0x3c8dd0[_0x3c8dd0.length - 2];
    }
    return _0x45c31b.end;
  }
}
export function parseAsrLive(_0x26290c) {
  if (!_0x26290c || typeof _0x26290c !== "object" || Array.isArray(_0x26290c)) {
    return null;
  }
  const _0x5979c4 = _0x26290c.periodS;
  const _0x40f592 =
    typeof _0x5979c4 === "number" && Number.isFinite(_0x5979c4) && _0x5979c4 > 0
      ? Math.round(_0x5979c4)
      : ASR_LIVE_DEFAULT_PERIOD_S;
  return {
    periodS: Math.min(
      ASR_LIVE_MAX_PERIOD_S,
      Math.max(ASR_LIVE_MIN_PERIOD_S, _0x40f592),
    ),
  };
}
export class AsrLiveReporter {
  constructor(_0x1e0cf5) {
    this.deps = _0x1e0cf5;
  }
  timer = null;
  inFlight = false;
  stopped = false;
  start() {
    const _0x61078 = this.deps;
    if (
      this.timer ||
      this.stopped ||
      !Number.isInteger(_0x61078.sessionId) ||
      _0x61078.sessionId <= 0
    ) {
      return false;
    }
    if (stateOf(_0x61078.sessionId).stopped) {
      return false;
    }
    const _0x5dcab8 =
      Math.min(
        ASR_LIVE_MAX_PERIOD_S,
        Math.max(
          ASR_LIVE_MIN_PERIOD_S,
          Math.round(_0x61078.periodS) || ASR_LIVE_DEFAULT_PERIOD_S,
        ),
      ) * 1000;
    const _0x1bffc0 =
      _0x61078.setInterval ||
      ((_0x1c4486, _0x3ebcf5) => {
        const _0x404246 = setInterval(_0x1c4486, _0x3ebcf5);
        _0x404246.unref?.();
        return _0x404246;
      });
    this.timer = _0x1bffc0(() => this.tick(), _0x5dcab8);
    return true;
  }
  stop() {
    this.stopped = true;
    if (this.timer) {
      const _0x3270c0 =
        this.deps.clearInterval || ((_0x97852f) => clearInterval(_0x97852f));
      try {
        _0x3270c0(this.timer);
      } catch {}
      this.timer = null;
    }
  }
  get running() {
    return !!this.timer && !this.stopped;
  }
  tick() {
    if (this.stopped || this.inFlight) {
      return;
    }
    const _0x169bde = this.deps;
    const _0x412b08 = stateOf(_0x169bde.sessionId);
    if (_0x412b08.stopped) {
      this.stop();
      return;
    }
    let _0x1d0be5;
    try {
      const _0x2acc78 = _0x169bde.closeWindow((_0x169bde.now || Date.now)());
      if (!_0x2acc78) {
        return;
      }
      _0x1d0be5 = buildBody(_0x169bde.sessionId, _0x412b08.seq + 1, _0x2acc78);
    } catch {
      return;
    }
    _0x412b08.seq = _0x1d0be5.seq;
    this.inFlight = true;
    let _0x3d2e6d;
    try {
      _0x3d2e6d = _0x169bde.post(_0x1d0be5);
    } catch {
      _0x3d2e6d = Promise.resolve(0);
    }
    Promise.resolve(_0x3d2e6d)
      .then(
        (_0x40202c) => _0x40202c,
        () => 0,
      )
      .then((_0x34038b) => {
        this.inFlight = false;
        const _0x952b69 = asrLiveVerdict(_0x34038b);
        if (_0x952b69 === "older" || _0x952b69 === "stop") {
          const _0x5343dc = !_0x412b08.stopped;
          _0x412b08.stopped = true;
          this.stop();
          if (_0x5343dc) {
            _0x169bde.log?.(
              "[AsrLive] stopped for session " +
                _0x169bde.sessionId +
                ": HTTP " +
                _0x34038b +
                (_0x952b69 === "older" ? " (older server)" : ""),
            );
          }
        }
      });
  }
}
