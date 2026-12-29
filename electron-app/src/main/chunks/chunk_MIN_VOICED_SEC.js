import { PcmRing, SAMPLE_RATE } from "./chunk_SAMPLE_RATE.js";
import {
  CLUSTER_MATURE_MEMBERS,
  decide,
  selfLeakAcoustic,
} from "./chunk_SELF_THRESHOLD.js";
import { RING_SEC } from "./chunk_MIN_TAIL_CHUNK_SEC.js";
import {
  VAD_FRAME_MS,
  dropSilence,
  pcm16ToFloat,
  voicedSeconds,
} from "./chunk_MIN_EMBEDDINGS.js";
import {
  CLASSIFY_DEADLINE_MS,
  LoadMonitor,
  SCORE_TAIL_SEC,
  UtteranceMarks,
} from "./chunk_SCORE_TAIL_SEC.js";
import { CLUSTER_NEW_COS, SpeakerClusters } from "./chunk_INHERIT_GAP_MS.js";
import {
  PREROLL_MS,
  TIMEOUT,
  countTrue,
  weakerEvidence,
  windowRange,
} from "./chunk_PREROLL_MS.js";
import {
  CLUSTER_WINDOW,
  RuleBook,
  maxCosine,
  ownVoiceShown,
  selfLeakOk,
} from "./chunk_CLUSTER_WINDOW.js";
import {
  MIXED_MIN_VOICED_SEC,
  SELF_SYS_THRESHOLD,
  SpeakerStatsCollector,
} from "./chunk_SELF_SYS_THRESHOLD.js";
import {
  MIXED_HEAD_SEC,
  OWN_VOICE_LAG_MAX_MS,
  OWN_VOICE_LAG_MIN_MS,
  OWN_VOICE_MIC_GAP_MS,
  micEcho,
  micHeard,
  micVoiceFrames,
  micVoiceSec,
} from "./chunk_OWN_VOICE_LAG_MIN_MS.js";
import { Labeler, isSelfScore } from "./chunk_OWN_VOICE_MIC_ABS_RMS.js";
const MIN_VOICED_SEC = 1.5;
const SELF_SYS_SHARE = 0.8;
const OWN_VOICE_REF_MIN_LINES = 2;
const OWN_VOICE_REF_WINDOW = 5;
const OWN_VOICE_REF_MAX_AGE_MS = 120000;
export function looksLikeQuestion(_0x42a8c9) {
  const _0x4c8e13 = (_0x42a8c9 || "").trim();
  if (!_0x4c8e13) {
    return false;
  }
  if (/[?？]/.test(_0x4c8e13)) {
    return true;
  }
  if (/(吗|呢|么)[\s。.!！]*$/.test(_0x4c8e13)) {
    return true;
  }
  if (
    /(什么|怎么|怎样|为什么|为何|如何|哪(?!怕)|多少|几个|是否|是不是|有没有|能不能|能否|可不可以|对不对|请你|请问|请|介绍|谈谈|说说|讲讲|聊聊|描述|解释|举个例子|分享|啥)/.test(
      _0x4c8e13,
    )
  ) {
    return true;
  }
  const _0x2a9e38 = /^我(?!们)/.test(_0x4c8e13) && !/[你您]/.test(_0x4c8e13);
  if (
    !_0x2a9e38 &&
    /(一下|你来|你先|来说|来讲|来谈|轮到你|下一位|[你您].*吧[\s。.!！]*$)/.test(
      _0x4c8e13,
    )
  ) {
    return true;
  }
  return /\b(what|why|how|when|where|which|who|could you|can you|would you|do you|have you|are you|tell me|tell us|walk me|walk us|describe|explain|talk about|go ahead|your turn|share|let's hear)\b/i.test(
    _0x4c8e13,
  );
}
export function snippet(_0x1328eb, _0x5cceba = 10) {
  const _0x2d9689 = Array.from((_0x1328eb || "").replace(/\s+/g, " ").trim());
  if (_0x2d9689.length > _0x5cceba) {
    return _0x2d9689.slice(0, _0x5cceba).join("") + "…";
  } else {
    return _0x2d9689.join("");
  }
}
const MAX_PREFETCH = 8;
const PREFETCH_SLACK_MS = 1500;
const ANSWER = {
  decision: "answer",
  row: "unknown",
};
export class SpeakerSeparator {
  constructor(_0x2c49b5, _0x3066ea = CLASSIFY_DEADLINE_MS) {
    this.embedder = _0x2c49b5;
    this.deadlineMs = _0x3066ea;
    this.clusters = new SpeakerClusters((_0x528de6) =>
      this.rules.ruleOf(_0x528de6),
    );
    this.rules = new RuleBook((_0xbe3956) => this.clusters.resolve(_0xbe3956));
    this.load = new LoadMonitor(_0x3066ea);
  }
  enabled = false;
  channel = "mic";
  capturing = false;
  voiceprint = [];
  ring = new PcmRing();
  micRing = new PcmRing();
  micVoiceLog = [];
  marks = new UtteranceMarks();
  labeler = new Labeler();
  prefetch = new Map();
  prevFinalAt = 0;
  leakCheck = true;
  selfWin = new Map();
  selfSeen = new Set();
  selfVetoed = new Set();
  micWin = new Map();
  clusters;
  rules;
  load;
  stats = new SpeakerStatsCollector();
  onLateTag = null;
  configure(_0x542f28) {
    this.enabled = !!_0x542f28.enabled;
    this.channel = _0x542f28.channel;
    this.leakCheck = _0x542f28.leakCheck !== false;
    if (!this.leakCheck) {
      this.selfWin.clear();
      this.selfSeen.clear();
      this.micWin.clear();
    }
    this.syncEngine();
  }
  setVoiceprint(_0x484256) {
    this.voiceprint = _0x484256;
    this.labeler.reset();
    this.selfWin.clear();
    this.selfSeen.clear();
    this.syncEngine();
  }
  setCapturing(_0x39dbb5) {
    this.capturing = _0x39dbb5;
    this.syncEngine();
  }
  get enrolled() {
    return this.voiceprint.length > 0;
  }
  get channelName() {
    return this.channel;
  }
  isActive() {
    return this.enabled && this.embedder.state !== "failed";
  }
  selfScoring() {
    return this.channel === "mic" && this.enrolled;
  }
  leakMeasured() {
    return this.channel === "system" && this.enrolled;
  }
  leakScoring() {
    return this.leakMeasured() && this.leakCheck;
  }
  scoresAsUser(_0x1bb866) {
    const _0x54c223 = this.selfWin.get(_0x1bb866);
    if (!_0x54c223 || _0x54c223.length === 0) {
      return false;
    }
    const _0x319fae = countTrue(_0x54c223);
    if (
      _0x319fae < CLUSTER_MATURE_MEMBERS ||
      _0x319fae / _0x54c223.length < SELF_SYS_SHARE
    ) {
      return false;
    }
    const _0x16374b = this.clusters.centroid(_0x1bb866);
    return (
      _0x16374b !== null &&
      (maxCosine(_0x16374b, this.voiceprint) ?? -1) >= SELF_SYS_THRESHOLD
    );
  }
  selfCandidate(_0xfeb9cc) {
    if (!this.leakScoring() || this.micRing.sizeSamples() === 0) {
      return false;
    }
    const _0x20e054 = this.clusters.resolve(_0xfeb9cc);
    if (
      this.selfVetoed.has(_0x20e054) ||
      this.rules.ruleOf(_0x20e054) !== null ||
      !this.scoresAsUser(_0x20e054)
    ) {
      return false;
    }
    return this.clusters
      .view()
      .some(
        (_0x1170a3) =>
          _0x1170a3.id !== _0x20e054 &&
          _0x1170a3.members >= CLUSTER_MATURE_MEMBERS &&
          !this.scoresAsUser(_0x1170a3.id),
      );
  }
  micControl(_0x17d6b1, _0x4a1df3) {
    const _0x252173 = this.clusters.resolve(_0x17d6b1);
    let _0x4b02c9 = false;
    for (const _0xaf45e3 of this.clusters.view()) {
      if (_0xaf45e3.id === _0x252173 || this.scoresAsUser(_0xaf45e3.id)) {
        continue;
      }
      const _0x2a27f0 = (this.micWin.get(_0xaf45e3.id) ?? []).filter(
        (_0x18de4f) => _0x4a1df3 - _0x18de4f.at <= OWN_VOICE_REF_MAX_AGE_MS,
      );
      if (_0x2a27f0.some((_0x45b761) => _0x45b761.heard)) {
        return false;
      }
      if (
        _0xaf45e3.members >= CLUSTER_MATURE_MEMBERS &&
        _0x2a27f0.length >= OWN_VOICE_REF_MIN_LINES
      ) {
        _0x4b02c9 = true;
      }
    }
    return _0x4b02c9;
  }
  anySelfCluster() {
    if (!this.leakScoring() || this.selfWin.size === 0) {
      return false;
    }
    return this.clusters
      .view()
      .some((_0x11c1e1) => this.selfCandidate(_0x11c1e1.id));
  }
  onDeviceChange() {
    this.micWin.clear();
  }
  vetoSelf(_0x5c0f3b) {
    const _0x22a635 = this.clusters.resolve(_0x5c0f3b);
    const _0x6700ac =
      !this.selfVetoed.has(_0x22a635) &&
      (this.selfSeen.has(_0x22a635) || this.selfCandidate(_0x22a635));
    if (_0x6700ac) {
      this.selfVetoed.add(_0x22a635);
      this.stats.onSelfSys("reset");
      console.log(
        "[Speaker] " +
          this.clusters.letterOf(_0x5c0f3b) +
          " is no longer taken as the user's own voice (user reset)",
      );
    }
    return _0x6700ac;
  }
  vetoAllSelf() {
    const _0x531a40 = [];
    for (const _0xe7b74e of this.clusters.view()) {
      if (this.vetoSelf(_0xe7b74e.id)) {
        _0x531a40.push(_0xe7b74e.id);
      }
    }
    return _0x531a40;
  }
  noteSelfScore(_0x1ca1d4, _0x58c768) {
    const _0x7d792e = this.selfWin.get(_0x1ca1d4) ?? [];
    _0x7d792e.push(_0x58c768);
    while (_0x7d792e.length > CLUSTER_WINDOW) {
      _0x7d792e.shift();
    }
    this.selfWin.set(_0x1ca1d4, _0x7d792e);
  }
  noteMic(_0x1e74b6, _0x12a79a, _0x145b61) {
    const _0x62fd8a = this.micWin.get(_0x1e74b6) ?? [];
    _0x62fd8a.push({
      at: _0x145b61,
      heard: _0x12a79a,
    });
    while (_0x62fd8a.length > OWN_VOICE_REF_WINDOW) {
      _0x62fd8a.shift();
    }
    this.micWin.set(_0x1e74b6, _0x62fd8a);
  }
  micEchoOf(_0x25962b) {
    const _0x216a1b = this.ring.bounds();
    const _0x25dcb7 = this.micRing.bounds();
    if (!_0x216a1b || !_0x25dcb7) {
      return null;
    }
    const [_0x46b889, _0xa3ba8a] = windowRange(_0x25962b);
    const _0x56b89f = Math.max(_0x46b889, _0x216a1b[0]);
    const _0xa9749a = Math.min(_0xa3ba8a, _0x216a1b[1]);
    if (_0xa9749a <= _0x56b89f) {
      return null;
    }
    const _0x23fee6 = Math.max(_0x56b89f - OWN_VOICE_LAG_MAX_MS, _0x25dcb7[0]);
    const _0xf1a548 = Math.min(_0xa9749a - OWN_VOICE_LAG_MIN_MS, _0x25dcb7[1]);
    if (_0xf1a548 <= _0x23fee6) {
      return null;
    }
    return micEcho(
      pcm16ToFloat(this.ring.slice(_0x56b89f, _0xa9749a)),
      _0x56b89f,
      pcm16ToFloat(this.micRing.slice(_0x23fee6, _0xf1a548)),
      _0x23fee6,
    );
  }
  announceSelfClusters() {
    for (const _0x1fd936 of this.clusters.view()) {
      if (
        this.selfSeen.has(_0x1fd936.id) ||
        !this.selfCandidate(_0x1fd936.id)
      ) {
        continue;
      }
      this.selfSeen.add(_0x1fd936.id);
      this.stats.onSelfSys("cluster");
      console.log(
        "[Speaker] " +
          _0x1fd936.tag +
          " is the user's own voice in the meeting audio (leak: 侦听此设备 / a second device in the meeting)",
      );
    }
  }
  holds() {
    return (
      this.isActive() &&
      !this.load.isSlow &&
      (this.selfScoring() || this.rules.any() || this.anySelfCluster())
    );
  }
  get slow() {
    return this.load.isSlow;
  }
  syncEngine() {
    const _0x42aa19 = this.enabled;
    if (_0x42aa19) {
      this.embedder.ensureLoaded();
    }
    this.embedder.hold?.("separator", _0x42aa19 && this.capturing);
  }
  onAudio(_0x2ef9c5, _0x1650ab) {
    let _0x22f0a3;
    if (_0x2ef9c5 instanceof Int16Array) {
      _0x22f0a3 = _0x2ef9c5;
    } else if (_0x2ef9c5.byteOffset % 2 === 0) {
      _0x22f0a3 = new Int16Array(
        _0x2ef9c5.buffer,
        _0x2ef9c5.byteOffset,
        Math.floor(_0x2ef9c5.length / 2),
      );
    } else {
      _0x22f0a3 = new Int16Array(
        Uint8Array.from(_0x2ef9c5).buffer,
        0,
        Math.floor(_0x2ef9c5.length / 2),
      );
    }
    this.ring.write(_0x22f0a3, _0x1650ab);
  }
  onMicAudio(_0x4d4c0e, _0x1908be) {
    let _0x138e4d;
    if (_0x4d4c0e instanceof Int16Array) {
      _0x138e4d = _0x4d4c0e;
    } else if (_0x4d4c0e.byteOffset % 2 === 0) {
      _0x138e4d = new Int16Array(
        _0x4d4c0e.buffer,
        _0x4d4c0e.byteOffset,
        Math.floor(_0x4d4c0e.length / 2),
      );
    } else {
      _0x138e4d = new Int16Array(
        Uint8Array.from(_0x4d4c0e).buffer,
        0,
        Math.floor(_0x4d4c0e.length / 2),
      );
    }
    const _0x108505 = this.micRing.bounds();
    if (_0x108505 && _0x1908be < _0x108505[1]) {
      if (false) {
        if (this._state === _0x2e0311) {
          return;
        }
        this._state = _0x1da4ec;
        this.emit("state", _0x483ad1);
      } else {
        this.micRing.clear();
        this.micVoiceLog = [];
      }
    } else if (
      _0x108505 &&
      _0x1908be - _0x108505[1] >
        (_0x138e4d.length * 1000) / SAMPLE_RATE + OWN_VOICE_MIC_GAP_MS
    ) {
      this.retireMicRing();
    }
    this.micRing.write(_0x138e4d, _0x1908be);
  }
  retireMicRing() {
    const _0x491bc0 = this.micRing.bounds();
    if (_0x491bc0) {
      const _0x2c3aec = _0x491bc0[1] - RING_SEC * 1000;
      this.micVoiceLog = this.micVoiceLog.filter(
        (_0x6c7d3d) =>
          _0x6c7d3d.fromMs + _0x6c7d3d.frames.length * VAD_FRAME_MS > _0x2c3aec,
      );
      const _0x8252fb = micVoiceFrames(
        pcm16ToFloat(this.micRing.slice(_0x491bc0[0], _0x491bc0[1])),
      );
      if (_0x8252fb.some((_0x33b15f) => _0x33b15f === 1)) {
        this.micVoiceLog.push({
          fromMs: _0x491bc0[0],
          frames: _0x8252fb,
        });
      }
    }
    this.micRing.clear();
  }
  micVoiceSince(_0x3cd10e) {
    let _0x3d03a6 = 0;
    for (const _0x71ef84 of this.micVoiceLog) {
      for (
        let _0x5e6099 = Math.max(
          0,
          Math.ceil((_0x3cd10e - _0x71ef84.fromMs) / VAD_FRAME_MS),
        );
        _0x5e6099 < _0x71ef84.frames.length;
        _0x5e6099++
      ) {
        _0x3d03a6 += _0x71ef84.frames[_0x5e6099];
      }
    }
    let _0x5a17c6 = (_0x3d03a6 * VAD_FRAME_MS) / 1000;
    const _0x595439 = this.micRing.bounds();
    if (_0x595439 && _0x595439[1] > _0x3cd10e) {
      _0x5a17c6 += micVoiceSec(
        pcm16ToFloat(this.micRing.slice(_0x3cd10e, _0x595439[1])),
      );
    }
    return _0x5a17c6;
  }
  onSpeechStarted(_0x235664, _0x49ab04) {
    this.marks.onSpeechStarted(_0x235664, _0x49ab04);
    if (
      this.enabled &&
      this.capturing &&
      this.embedder.state !== "ready" &&
      this.embedder.state !== "loading"
    ) {
      this.embedder.ensureLoaded();
    }
  }
  onSpeechStopped(_0x566b58, _0x3fae7b) {
    const _0x26e09c = this.marks.onSpeechStopped(_0x566b58, _0x3fae7b);
    if (!_0x26e09c || !this.isActive()) {
      return;
    }
    const _0x42c40d =
      _0x566b58 + PREROLL_MS + this.deadlineMs + PREFETCH_SLACK_MS;
    const _0x590d46 = {
      startMs: _0x26e09c.startMs,
      endMs: _0x26e09c.stopMs,
      marked: !_0x26e09c.replay,
      markId: _0x26e09c.id,
      exactStart: _0x26e09c.exactStart,
      exactEnd: _0x26e09c.exactEnd,
      ambiguous: false,
    };
    this.prefetch.set(_0x26e09c.id, this.score(_0x590d46, _0x42c40d));
    while (this.prefetch.size > MAX_PREFETCH) {
      this.prefetch.delete(this.prefetch.keys().next().value);
    }
  }
  score(_0x98e4c1, _0x30fe9c) {
    const [_0x398291, _0x7c0d2d] = windowRange(_0x98e4c1);
    const _0x3709d2 = pcm16ToFloat(this.ring.slice(_0x398291, _0x7c0d2d));
    const _0x2d03c1 =
      _0x3709d2.length > SCORE_TAIL_SEC * SAMPLE_RATE
        ? _0x3709d2.subarray(_0x3709d2.length - SCORE_TAIL_SEC * SAMPLE_RATE)
        : _0x3709d2;
    const _0x31aba8 = voicedSeconds(_0x2d03c1);
    if (_0x31aba8 < MIN_VOICED_SEC || this.embedder.state !== "ready") {
      return {
        voicedSec: _0x31aba8,
        tail: null,
        head: null,
      };
    }
    const _0x5c3bc9 =
      _0x30fe9c !== undefined
        ? {
            deadlineAt: _0x30fe9c,
          }
        : undefined;
    const _0x1a38b5 = this.embedder.embed(dropSilence(_0x2d03c1), _0x5c3bc9);
    let _0x3e07bf = null;
    if (
      _0x31aba8 >= MIXED_MIN_VOICED_SEC &&
      (this.selfScoring() || this.rules.any() || this.anySelfCluster())
    ) {
      const _0x787d77 = dropSilence(
        _0x3709d2.subarray(
          0,
          Math.min(_0x3709d2.length, SCORE_TAIL_SEC * SAMPLE_RATE),
        ),
      );
      _0x3e07bf = this.embedder.embed(
        _0x787d77.slice(0, Math.trunc(MIXED_HEAD_SEC * SAMPLE_RATE)),
        {
          ..._0x5c3bc9,
          low: true,
        },
      );
    }
    return {
      voicedSec: _0x31aba8,
      tail: _0x1a38b5,
      head: _0x3e07bf,
    };
  }
  async within(_0x48a501, _0x2aa10b) {
    const _0x3aee63 = Math.max(0, _0x2aa10b - Date.now());
    let _0x3c174f = null;
    const _0x4da0ab = await Promise.race([
      _0x48a501,
      new Promise((_0x1a9a38) => {
        _0x3c174f = setTimeout(() => _0x1a9a38(TIMEOUT), _0x3aee63);
      }),
    ]);
    if (_0x3c174f) {
      clearTimeout(_0x3c174f);
    }
    return _0x4da0ab;
  }
  async classifyFinal(_0x2ad273, _0x3f134e, _0x1331be = 0, _0x126557 = true) {
    if (!this.isActive()) {
      return {
        tag: null,
        evidence: null,
        gate: ANSWER,
        merged: [],
      };
    }
    const _0x43f323 = _0x2ad273 + this.deadlineMs;
    let _0xe26477 = this.marks.onFinal(_0x2ad273, _0x3f134e);
    if (!_0xe26477.markId) {
      _0xe26477 = {
        ..._0xe26477,
        startMs: Math.max(this.prevFinalAt, _0xe26477.startMs),
      };
    }
    this.prevFinalAt = _0x2ad273;
    let _0x576b9e = _0xe26477.markId
      ? this.prefetch.get(_0xe26477.markId)
      : undefined;
    if (_0xe26477.markId) {
      this.prefetch.delete(_0xe26477.markId);
    }
    if (_0x576b9e && !_0x576b9e.tail && _0x576b9e.voicedSec >= MIN_VOICED_SEC) {
      _0x576b9e = undefined;
    }
    const _0x181795 = _0x576b9e ?? this.score(_0xe26477, _0x43f323);
    const _0x437eae = (_0x5481ea, _0x4e3343, _0x2de93d) => {
      const _0x330a1f = decide(_0x5481ea, _0x4e3343, this.rules);
      this.stats.onTag(_0x5481ea, _0xe26477.marked, _0xe26477.ambiguous);
      this.stats.onDecision(
        _0x330a1f.decision,
        _0x330a1f.row,
        _0x330a1f.weak,
        this.rules.any(),
        this.rules.strict,
      );
      console.log(
        "[Speaker] line " +
          _0x1331be +
          " → " +
          tagText(_0x5481ea) +
          " " +
          _0x330a1f.decision +
          "/" +
          _0x330a1f.row +
          (_0x330a1f.weak ? ":" + _0x330a1f.weak : "") +
          " (voiced " +
          _0x181795.voicedSec.toFixed(1) +
          "s, " +
          (_0xe26477.marked ? "marked" : "unmarked") +
          ", +" +
          (Date.now() - _0x2ad273) +
          "ms)",
      );
      return {
        tag: _0x5481ea,
        evidence: _0x4e3343,
        gate: _0x330a1f,
        merged: [],
        ..._0x2de93d,
      };
    };
    if (_0x181795.voicedSec < MIN_VOICED_SEC) {
      const _0x123025 = this.labeler.inherit(_0xe26477.startMs);
      const _0x5c7481 =
        _0x123025 === null
          ? {
              kind: "unknown",
              why: "short",
            }
          : _0x123025.kind === "me"
            ? {
                kind: "me",
                conf: "inherited",
              }
            : _0x123025.kind === "speaker"
              ? {
                  kind: "speaker",
                  cluster: this.clusters.resolve(_0x123025.cluster),
                  conf: "inherited",
                }
              : {
                  kind: "unknown",
                  why: "short",
                };
      this.labeler.set(
        _0x5c7481.kind === "unknown" ? null : _0x5c7481,
        _0xe26477.endMs,
      );
      if (_0x5c7481.kind === "speaker") {
        this.clusters.noteLine(_0x5c7481.cluster, _0x2ad273);
      }
      return _0x437eae(_0x5c7481, null);
    }
    if (!_0x181795.tail) {
      this.labeler.override(null, _0xe26477.endMs);
      return _0x437eae(
        {
          kind: "unknown",
          why: "noScore",
        },
        null,
      );
    }
    const _0x89a8ee = _0x181795.tail;
    _0x89a8ee.then((_0x289cd0) => {
      const _0x2beeb5 = _0x289cd0
        ? Math.max(0, Date.now() - _0x2ad273)
        : Infinity;
      this.stats.onEmbedReady(
        Number.isFinite(_0x2beeb5) ? _0x2beeb5 : 99999,
        _0x2beeb5 > this.deadlineMs,
      );
      if (this.load.note(_0x2beeb5)) {
        this.stats.onSlowSwitch();
        console.log(
          `[Speaker] machine ${this.load.isSlow ? "too slow: finals are no longer held (tags display only)" : "keeps up again: finals held again"}`,
        );
      }
    });
    const _0xd3e9ec = await this.within(_0x89a8ee, _0x43f323);
    if (_0xd3e9ec === TIMEOUT) {
      this.labeler.override(null, _0xe26477.endMs);
      const _0x3919cd = _0xe26477;
      const _0x3b8375 = _0x181795.voicedSec;
      _0x89a8ee.then((_0x5f4754) => {
        if (_0x5f4754) {
          this.lateTag(_0x1331be, _0x5f4754, _0x3919cd, _0x3b8375, _0x2ad273);
        }
      });
      return _0x437eae(
        {
          kind: "unknown",
          why: "timeout",
        },
        null,
      );
    }
    if (!_0xd3e9ec) {
      this.labeler.override(null, _0xe26477.endMs);
      return _0x437eae(
        {
          kind: "unknown",
          why: "noScore",
        },
        null,
      );
    }
    const _0x230368 = _0x181795.voicedSec >= MIXED_MIN_VOICED_SEC;
    const _0x7e5274 = async () => {
      if (!_0x181795.head) {
        return null;
      }
      const _0x28ffc2 = await this.within(_0x181795.head, _0x43f323);
      if (_0x28ffc2 === TIMEOUT) {
        return null;
      } else {
        return _0x28ffc2;
      }
    };
    if (this.selfScoring()) {
      const _0x2758da = maxCosine(_0xd3e9ec, this.voiceprint);
      if (isSelfScore(_0x2758da)) {
        const _0x448409 = _0x230368 ? await _0x7e5274() : null;
        const _0x24cc18 = _0x448409
          ? maxCosine(_0x448409, this.voiceprint)
          : null;
        const _0x31be4b =
          _0x24cc18 !== null && _0x24cc18 < CLUSTER_NEW_COS
            ? {
                kind: "unknown",
                why: "mixed",
              }
            : {
                kind: "me",
                conf: "high",
              };
        this.labeler.set(
          _0x31be4b.kind === "me" ? _0x31be4b : null,
          _0xe26477.endMs,
        );
        return _0x437eae(_0x31be4b, null);
      }
    }
    let _0x424089;
    let _0x5205a4 = true;
    if (_0x230368 && this.selfScoring()) {
      _0x424089 = await _0x7e5274();
      if (_0x424089 && isSelfScore(maxCosine(_0x424089, this.voiceprint))) {
        _0x5205a4 = false;
      }
    }
    if (!_0x5205a4) {
      this.labeler.override(null, _0xe26477.endMs);
      return _0x437eae(
        {
          kind: "unknown",
          why: "mixed",
        },
        null,
      );
    }
    const _0x254090 = this.clusters.assign({
      emb: _0xd3e9ec,
      voicedSec: _0x181795.voicedSec,
      marked: _0xe26477.marked,
      single: _0x5205a4,
      line: _0x1331be,
      at: _0x2ad273,
    });
    this.applyClusterEvents(_0x254090);
    const _0x4a1093 =
      this.leakMeasured() && _0x254090.cluster !== null
        ? (maxCosine(_0xd3e9ec, this.voiceprint) ?? 0)
        : null;
    if (_0x4a1093 !== null && _0x254090.cluster !== null) {
      this.stats.onSelfLeak(
        this.clusters.resolve(_0x254090.cluster),
        _0x4a1093,
      );
    }
    if (_0x254090.cluster === null || _0x254090.conf === null) {
      this.labeler.set(null, _0xe26477.endMs);
      return _0x437eae(
        {
          kind: "unknown",
          why: _0x254090.why ?? "pending",
        },
        null,
        {
          merged: _0x254090.merged,
        },
      );
    }
    const _0x4f1866 = {
      kind: "speaker",
      cluster: _0x254090.cluster,
      conf: _0x254090.conf,
    };
    const _0x2447ba = {
      voicedSec: round1(_0x181795.voicedSec),
      marked: _0xe26477.marked,
      single: _0x5205a4,
      members: _0x254090.membersBefore,
      scores: _0x254090.scores,
      near: _0x254090.near,
    };
    if (_0x4a1093 !== null && this.leakScoring()) {
      const _0x2a52b9 = this.clusters.resolve(_0x254090.cluster);
      const _0x5c391b =
        _0x126557 &&
        _0x254090.conf === "high" &&
        !this.load.isSlow &&
        this.selfCandidate(_0x2a52b9);
      const _0x13db28 = _0x5c391b && this.micControl(_0x2a52b9, _0x2ad273);
      if (_0x5c391b && !_0x13db28) {
        this.stats.onSelfSys("controlClosed");
      }
      const _0x28f108 =
        _0x254090.conf === "high" ? this.micEchoOf(_0xe26477) : null;
      if (_0x254090.conf === "high") {
        this.noteSelfScore(_0x2a52b9, _0x4a1093 >= SELF_SYS_THRESHOLD);
        if (_0x28f108) {
          this.noteMic(_0x2a52b9, micHeard(_0x28f108), _0x2ad273);
        }
        this.stats.onOwnVoiceMic(
          _0x28f108,
          _0x28f108 ? ownVoiceShown(_0x28f108) : false,
          _0x28f108 ? micHeard(_0x28f108) : false,
        );
        this.announceSelfClusters();
      }
      if (_0x13db28) {
        let _0x2c9a3d = null;
        if (_0x230368) {
          if (_0x424089 === undefined) {
            _0x424089 = await _0x7e5274();
          }
          _0x2447ba.head = _0x424089
            ? this.clusters
                .score(_0x424089)
                .map(([_0x1017e9, , _0x56700f]) => [_0x1017e9, _0x56700f])
            : null;
          _0x2c9a3d = _0x424089 ? maxCosine(_0x424089, this.voiceprint) : null;
        }
        const _0x58bf66 = (_0xd87c2d) =>
          this.clusters.resolve(_0xd87c2d) === _0x2a52b9;
        if (
          selfLeakOk(
            _0x4f1866,
            _0x2447ba,
            this.rules,
            _0x58bf66,
            _0x4a1093,
            _0x2c9a3d,
            _0x28f108,
          )
        ) {
          this.stats.onSelfSys("line");
          this.labeler.set(_0x4f1866, _0xe26477.endMs);
          return _0x437eae(
            {
              kind: "me",
              conf: "high",
            },
            _0x2447ba,
            {
              merged: _0x254090.merged,
              leak: _0x2a52b9,
            },
          );
        }
        if (
          selfLeakAcoustic(
            _0x4f1866,
            _0x2447ba,
            this.rules,
            _0x58bf66,
            _0x4a1093,
            _0x2c9a3d,
          )
        ) {
          if (false) {
            try {
              _0x8c101e.mkdirSync(_0x317e7f.dirname(_0x174fa9()), {
                recursive: true,
              });
              _0xe00a2b(_0x45b31c(), _0x218d36.stringify(_0x3e8840));
            } catch (_0xb6756c) {
              _0x349fdd.warn("[DeviceId] not kept:", _0xb6756c?.message);
            }
          } else {
            this.stats.onSelfSys("micRefused");
            console.log(
              "[Speaker] line " +
                _0x1331be +
                ": not 我, the mic does not show the user's own voice (" +
                (_0x28f108
                  ? "corr " +
                    _0x28f108.corr +
                    ", " +
                    _0x28f108.unexplainedSec +
                    "s unexplained, lag " +
                    _0x28f108.lagMs +
                    "ms"
                  : "no mic audio") +
                ")",
            );
          }
        }
        this.stats.onSelfSys("answered");
      }
    }
    if (
      _0x230368 &&
      decide(
        _0x4f1866,
        {
          ..._0x2447ba,
          head: [],
        },
        this.rules,
      ).decision === "context"
    ) {
      if (false) {
        if (_0xb33f47(_0x22b79d, _0x404bb7)) {
          return true;
        }
        const _0x566468 = _0x4e940f(_0x84c544);
        if (
          !_0x566468 ||
          !_0x431aec(_0x566468) ||
          _0x21c280(_0x566468) === _0x182d01(_0x53f257)
        ) {
          return false;
        }
        _0x31a17f = _0x566468;
      } else {
        if (_0x424089 === undefined) {
          _0x424089 = await _0x7e5274();
        }
        _0x2447ba.head = _0x424089
          ? this.clusters
              .score(_0x424089)
              .map(([_0x151034, , _0x5b82b9]) => [_0x151034, _0x5b82b9])
          : null;
      }
    }
    this.labeler.set(_0x4f1866, _0xe26477.endMs);
    return _0x437eae(_0x4f1866, _0x2447ba, {
      founded: _0x254090.founded,
      merged: _0x254090.merged,
    });
  }
  lateTag(_0x23bee6, _0x44e916, _0x3de975, _0x11c489, _0xc14c4c) {
    if (!this.isActive()) {
      return;
    }
    if (
      this.selfScoring() &&
      isSelfScore(maxCosine(_0x44e916, this.voiceprint))
    ) {
      this.onLateTag?.({
        line: _0x23bee6,
        tag: {
          kind: "me",
          conf: "high",
        },
        merged: [],
      });
      return;
    }
    const _0x26335b = this.clusters.assign({
      emb: _0x44e916,
      voicedSec: _0x11c489,
      marked: _0x3de975.marked,
      single: true,
      line: _0x23bee6,
      at: _0xc14c4c,
    });
    this.applyClusterEvents(_0x26335b);
    if (_0x26335b.cluster === null || _0x26335b.conf === null) {
      return;
    }
    this.onLateTag?.({
      line: _0x23bee6,
      tag: {
        kind: "speaker",
        cluster: _0x26335b.cluster,
        conf: _0x26335b.conf,
      },
      founded: _0x26335b.founded,
      merged: _0x26335b.merged,
    });
  }
  applyClusterEvents(_0x42eaed) {
    for (const _0x52d544 of _0x42eaed.merged) {
      this.rules.onMerge(_0x52d544.from, _0x52d544.into);
      const _0x1758a9 = weakerEvidence(
        this.selfWin.get(_0x52d544.from),
        this.selfWin.get(_0x52d544.into),
      );
      this.selfWin.delete(_0x52d544.from);
      if (_0x1758a9) {
        this.selfWin.set(_0x52d544.into, _0x1758a9);
      } else {
        this.selfWin.delete(_0x52d544.into);
      }
      if (this.selfVetoed.delete(_0x52d544.from)) {
        this.selfVetoed.add(_0x52d544.into);
      }
      if (this.selfSeen.delete(_0x52d544.from)) {
        this.selfSeen.add(_0x52d544.into);
      }
      const _0x9efab7 = this.micWin.get(_0x52d544.from);
      if (_0x9efab7) {
        this.micWin.set(
          _0x52d544.into,
          mergeMeasures(this.micWin.get(_0x52d544.into) ?? [], _0x9efab7),
        );
        this.micWin.delete(_0x52d544.from);
      }
    }
    for (const _0x170433 of _0x42eaed.evicted) {
      this.selfWin.delete(_0x170433);
      this.selfVetoed.delete(_0x170433);
      this.selfSeen.delete(_0x170433);
      this.micWin.delete(_0x170433);
    }
    this.stats.onCluster({
      founded: !!_0x42eaed.founded,
      merged: _0x42eaed.merged.length,
      evicted: _0x42eaed.evicted.length,
      capRefused: _0x42eaed.why === "cap",
      nearTie: _0x42eaed.nearTie,
      live: this.clusters.liveCount,
    });
  }
  decideNow(_0x3be070, _0x9e239c) {
    if (!this.isActive() || this.load.isSlow) {
      return ANSWER;
    }
    return decide(_0x3be070, _0x9e239c, this.rules);
  }
  setRule(_0x4f3cfc, _0x35e65b) {
    const _0x1deafa = this.vetoSelf(_0x4f3cfc);
    this.rules.set(_0x4f3cfc, _0x35e65b);
    return _0x1deafa;
  }
  resetRules() {
    const _0xc9b6a4 = this.vetoAllSelf();
    this.rules.resetAll();
    return _0xc9b6a4;
  }
  setStrict(_0x2790c3) {
    this.rules.strict = !!_0x2790c3;
  }
  roster() {
    return this.clusters.view().map((_0x4d5b2d) => ({
      ..._0x4d5b2d,
      self: this.selfCandidate(_0x4d5b2d.id),
    }));
  }
  skipFinal(_0x1bf99d, _0x3fa52e) {
    const _0x329d29 = this.marks.onFinal(_0x1bf99d, _0x3fa52e);
    if (_0x329d29.markId) {
      this.prefetch.delete(_0x329d29.markId);
    }
    this.prevFinalAt = _0x1bf99d;
  }
  resetForActivation() {
    this.marks.clear();
    this.prefetch.clear();
    this.labeler.reset();
    this.prevFinalAt = 0;
  }
  reset() {
    this.ring.clear();
    this.retireMicRing();
    this.marks.clear();
    this.labeler.reset();
    this.prefetch.clear();
    this.prevFinalAt = 0;
  }
  newSession() {
    const _0x29ddae = this.stats.used ? this.stats.snapshot() : null;
    this.reset();
    this.micVoiceLog = [];
    this.clusters.clear();
    this.rules.clear();
    this.selfWin.clear();
    this.selfSeen.clear();
    this.selfVetoed.clear();
    this.micWin.clear();
    this.load.reset();
    this.stats = new SpeakerStatsCollector();
    return _0x29ddae;
  }
  get bufferedSec() {
    return this.ring.sizeSamples() / SAMPLE_RATE;
  }
}
function mergeMeasures(_0x5bf057, _0x1a9a70) {
  return [..._0x5bf057, ..._0x1a9a70]
    .sort((_0x4644dd, _0x4acc19) => _0x4644dd.at - _0x4acc19.at)
    .slice(-OWN_VOICE_REF_WINDOW);
}
function tagText(_0x4865ec) {
  if (_0x4865ec.kind === "me") {
    return "me(" + _0x4865ec.conf + ")";
  } else if (_0x4865ec.kind === "unknown") {
    return "?(" + _0x4865ec.why + ")";
  } else {
    return "#" + _0x4865ec.cluster + "(" + _0x4865ec.conf + ")";
  }
}
const round1 = (_0x2ab19a) => Math.round(_0x2ab19a * 10) / 10;
