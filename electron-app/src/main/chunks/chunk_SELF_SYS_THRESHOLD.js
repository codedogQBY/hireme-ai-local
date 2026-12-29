import { SPEAKER_COUNT_CAP, bump } from "./chunk_SCORE_TAIL_SEC.js";
export const SELF_SYS_THRESHOLD = 0.6;
export const SUPPRESS_MIN_VOICED_SEC = 2.5;
export const MIXED_MIN_VOICED_SEC = 4;
const EMBED_BUCKETS = [100, 250, 500, 1000];
const LEAK_BUCKETS = [0.2, 0.3, 0.4, 0.5];
const SELF_SYS_KEY = {
  cluster: "clusters",
  line: "lines",
  answered: "answered",
  reset: "resets",
  question: "questions",
  asked: "asked",
  micRefused: "micRefused",
  controlClosed: "controlClosed",
};
export class SpeakerStatsCollector {
  s = emptyStats();
  leakMax = new Map();
  onTag(_0x14ceae, _0x536878, _0x186dd4 = false) {
    const _0x4abab4 = this.s;
    if (_0x14ceae.kind === "me") {
      _0x4abab4.lines.me = bump(_0x4abab4.lines.me);
    } else if (_0x14ceae.kind === "unknown") {
      _0x4abab4.lines.unknown = bump(_0x4abab4.lines.unknown);
      _0x4abab4.unknown[_0x14ceae.why] = bump(_0x4abab4.unknown[_0x14ceae.why]);
    } else {
      _0x4abab4.lines[_0x14ceae.conf] = bump(_0x4abab4.lines[_0x14ceae.conf]);
    }
    if (_0x536878) {
      _0x4abab4.marks.marked = bump(_0x4abab4.marks.marked);
    } else {
      _0x4abab4.marks.unmarked = bump(_0x4abab4.marks.unmarked);
    }
    if (_0x186dd4) {
      _0x4abab4.marks.ambiguous = bump(_0x4abab4.marks.ambiguous);
    }
  }
  onDecision(_0x2a28af, _0x49ddc8, _0x13fb34, _0x594518, _0x4aad97) {
    const _0x3d3bf5 = this.s;
    _0x3d3bf5.decisions[_0x2a28af] = bump(_0x3d3bf5.decisions[_0x2a28af]);
    _0x3d3bf5.rows[_0x49ddc8] = bump(_0x3d3bf5.rows[_0x49ddc8]);
    if (_0x13fb34) {
      _0x3d3bf5.weak[_0x13fb34] = bump(_0x3d3bf5.weak[_0x13fb34]);
    }
    if (
      _0x594518 &&
      _0x2a28af === "answer" &&
      (_0x49ddc8 === "weak" || _0x49ddc8 === "low" || _0x49ddc8 === "inherited")
    ) {
      _0x3d3bf5.failOpen = bump(_0x3d3bf5.failOpen);
    }
    if (_0x4aad97 && _0x2a28af === "context" && _0x49ddc8 !== "suppress") {
      _0x3d3bf5.strictSuppressed = bump(_0x3d3bf5.strictSuppressed);
    }
  }
  onCluster(_0x1359ed) {
    const _0x520944 = this.s.clusters;
    if (_0x1359ed.founded) {
      _0x520944.founded = bump(_0x520944.founded);
    }
    for (let _0xdbdc81 = 0; _0xdbdc81 < (_0x1359ed.merged || 0); _0xdbdc81++) {
      _0x520944.merged = bump(_0x520944.merged);
    }
    for (let _0x54b73b = 0; _0x54b73b < (_0x1359ed.evicted || 0); _0x54b73b++) {
      _0x520944.evicted = bump(_0x520944.evicted);
    }
    if (_0x1359ed.capRefused) {
      _0x520944.capRefused = bump(_0x520944.capRefused);
    }
    if (_0x1359ed.nearTie) {
      this.s.nearTies = bump(this.s.nearTies);
    }
    _0x520944.maxLive = Math.max(
      _0x520944.maxLive,
      Math.min(_0x1359ed.live, SPEAKER_COUNT_CAP),
    );
  }
  onRule(_0xd062f7, _0x501cb9) {
    this.s.rules[_0xd062f7] = bump(this.s.rules[_0xd062f7]);
    this.s.ruleSurface[_0x501cb9] = bump(this.s.ruleSurface[_0x501cb9]);
  }
  onCancel() {
    this.s.cancels = bump(this.s.cancels);
  }
  onUndo() {
    this.s.undos = bump(this.s.undos);
  }
  onSuppressedQuestion(_0x506ffa, _0x33874b = false) {
    if (_0x33874b) {
      this.onSelfSys("question");
    } else {
      this.s.suppressedQuestions = bump(this.s.suppressedQuestions);
    }
    if (_0x506ffa) {
      this.s.notices = bump(this.s.notices);
    }
  }
  onEmbedReady(_0x14c84d, _0x11cbf4) {
    let _0x53279a = EMBED_BUCKETS.findIndex(
      (_0x8b80ee) => _0x14c84d < _0x8b80ee,
    );
    if (_0x53279a < 0) {
      _0x53279a = EMBED_BUCKETS.length;
    }
    this.s.embedMs[_0x53279a] = bump(this.s.embedMs[_0x53279a]);
    if (_0x11cbf4) {
      this.s.deadlineMiss = bump(this.s.deadlineMiss);
    }
  }
  onSlowFinal() {
    this.s.slowFinals = bump(this.s.slowFinals);
  }
  onSlowSwitch() {
    this.s.slowSwitches = bump(this.s.slowSwitches);
  }
  onSelfLeak(_0x510e7e, _0x23b193) {
    const _0x40fb60 = this.leakMax.get(_0x510e7e);
    if (_0x40fb60 === undefined || _0x23b193 > _0x40fb60) {
      this.leakMax.set(_0x510e7e, _0x23b193);
    }
  }
  onSelfSys(_0x3d91ae) {
    const _0x5f2fe0 = SELF_SYS_KEY[_0x3d91ae];
    this.s.selfSys[_0x5f2fe0] = bump(this.s.selfSys[_0x5f2fe0]);
  }
  onOwnVoiceMic(_0x3be722, _0x43efad, _0x46ce8c) {
    const _0x3aa381 = this.s.ownVoiceMic;
    if (!_0x3be722) {
      _0x3aa381.none = bump(_0x3aa381.none);
      return;
    }
    _0x3aa381.lines = bump(_0x3aa381.lines);
    if (_0x43efad) {
      _0x3aa381.shown = bump(_0x3aa381.shown);
    }
    if (_0x46ce8c) {
      _0x3aa381.heard = bump(_0x3aa381.heard);
    }
  }
  snapshot() {
    const _0x2d6252 = JSON.parse(JSON.stringify(this.s));
    for (const _0x2ab934 of this.leakMax.values()) {
      let _0x4ecd2f = LEAK_BUCKETS.findIndex(
        (_0x10f2fc) => _0x2ab934 < _0x10f2fc,
      );
      if (_0x4ecd2f < 0) {
        _0x4ecd2f = LEAK_BUCKETS.length;
      }
      _0x2d6252.selfLeak[_0x4ecd2f] = bump(_0x2d6252.selfLeak[_0x4ecd2f]);
    }
    return _0x2d6252;
  }
  get used() {
    const _0x5bdda3 = this.s.lines;
    return (
      _0x5bdda3.me +
        _0x5bdda3.high +
        _0x5bdda3.low +
        _0x5bdda3.inherited +
        _0x5bdda3.unknown >
      0
    );
  }
}
function emptyStats() {
  return {
    v: 1,
    lines: {
      me: 0,
      high: 0,
      low: 0,
      inherited: 0,
      unknown: 0,
    },
    unknown: {
      noScore: 0,
      timeout: 0,
      short: 0,
      pending: 0,
      mixed: 0,
      cap: 0,
    },
    marks: {
      marked: 0,
      unmarked: 0,
      ambiguous: 0,
    },
    decisions: {
      self: 0,
      answer: 0,
      context: 0,
    },
    rows: {
      self: 0,
      unknown: 0,
      answered: 0,
      inherited: 0,
      low: 0,
      weak: 0,
      suppress: 0,
    },
    weak: {
      short: 0,
      unmarked: 0,
      mixed: 0,
      immature: 0,
      near: 0,
      plausible: 0,
      head: 0,
    },
    failOpen: 0,
    strictSuppressed: 0,
    clusters: {
      founded: 0,
      merged: 0,
      evicted: 0,
      capRefused: 0,
      maxLive: 0,
    },
    nearTies: 0,
    rules: {
      answer: 0,
      mute: 0,
      reset: 0,
      resetAll: 0,
      strictOn: 0,
      strictOff: 0,
    },
    ruleSurface: {
      menu: 0,
      hotkey: 0,
    },
    cancels: 0,
    undos: 0,
    suppressedQuestions: 0,
    notices: 0,
    embedMs: [0, 0, 0, 0, 0],
    deadlineMiss: 0,
    slowFinals: 0,
    slowSwitches: 0,
    selfLeak: [0, 0, 0, 0, 0],
    selfSys: {
      clusters: 0,
      lines: 0,
      answered: 0,
      resets: 0,
      questions: 0,
      asked: 0,
      micRefused: 0,
      controlClosed: 0,
    },
    ownVoiceMic: {
      lines: 0,
      shown: 0,
      heard: 0,
      none: 0,
    },
  };
}
