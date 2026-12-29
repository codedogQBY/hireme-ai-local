import {
  ECHO_MIN_ORDERED,
  OWN_WORDS,
  corpusCoverage,
} from "./chunk_ECHO_MIN_ORDERED.js";
export const CORPUS_SEPARATOR = "、";
export class VoicedSegmentGuard {
  static VOICED_RMS = 150 / 32768;
  static FLOOR_RMS = 30 / 32768;
  static PEAK_RATIO = 0.3;
  static LOOKBACK_MS = 3000;
  static MAX_OPEN = 8;
  peak = 0;
  lastVoicedAt = Number.NEGATIVE_INFINITY;
  dueAt = Number.NEGATIVE_INFINITY;
  prevFinalAt = 0;
  starts = [];
  reset(_0x41da28) {
    this.lastVoicedAt = Number.NEGATIVE_INFINITY;
    this.dueAt = Number.NEGATIVE_INFINITY;
    this.prevFinalAt = _0x41da28;
    this.starts = [];
  }
  onAudioSent(_0x522d13, _0x5c9c0f, _0x399dbe = 0, _0x5afcae = 0) {
    if (
      typeof _0x522d13 !== "number" ||
      !(_0x522d13 >= 0) ||
      !Number.isFinite(_0x522d13)
    ) {
      return;
    }
    const _0x4ab844 =
      typeof _0x399dbe === "number" &&
      _0x399dbe > 0 &&
      Number.isFinite(_0x399dbe)
        ? _0x399dbe
        : 0;
    const _0x4864e9 =
      typeof _0x5afcae === "number" &&
      _0x5afcae > 0 &&
      Number.isFinite(_0x5afcae)
        ? _0x5afcae
        : 0;
    this.dueAt = Math.max(
      this.dueAt + _0x4ab844,
      _0x5c9c0f + Math.max(_0x4864e9, _0x4ab844),
    );
    if (_0x522d13 > this.peak) {
      this.peak = _0x522d13;
    }
    if (_0x522d13 >= this.threshold()) {
      this.lastVoicedAt = this.dueAt;
    }
  }
  onSpeechStarted(_0x2c2548) {
    this.starts.push(_0x2c2548);
    if (this.starts.length > VoicedSegmentGuard.MAX_OPEN) {
      this.starts.shift();
    }
  }
  onFinal(_0x176a1d, _0x4280ff = true) {
    const _0x5ce6db = this.starts.length
      ? this.starts.shift()
      : this.prevFinalAt;
    this.prevFinalAt = _0x176a1d;
    if (!_0x4280ff) {
      return true;
    }
    return this.lastVoicedAt >= _0x5ce6db - VoicedSegmentGuard.LOOKBACK_MS;
  }
  threshold() {
    const _0x43edc8 = VoicedSegmentGuard;
    return Math.max(
      _0x43edc8.FLOOR_RMS,
      Math.min(_0x43edc8.VOICED_RMS, _0x43edc8.PEAK_RATIO * this.peak),
    );
  }
}
const ECHO_COVERAGE = 0.9;
const ECHO_MIN_RUN = 3;
export function isCorpusEcho(_0x5930af, _0x2780e8) {
  const _0x853553 = corpusCoverage(_0x5930af, _0x2780e8);
  return (
    _0x853553.chars > 0 &&
    _0x853553.own < OWN_WORDS &&
    _0x853553.coverage >= ECHO_COVERAGE &&
    (_0x853553.run >= ECHO_MIN_RUN || _0x853553.inOrder >= ECHO_MIN_ORDERED)
  );
}
export function mayBecomeCorpusEcho(_0x35056f, _0x39b40a) {
  const _0x3176d2 = corpusCoverage(_0x35056f, _0x39b40a);
  return (
    _0x3176d2.chars > 0 &&
    _0x3176d2.own < OWN_WORDS &&
    _0x3176d2.coverage >= ECHO_COVERAGE &&
    (_0x3176d2.run >= 2 || _0x3176d2.inOrder >= ECHO_MIN_ORDERED)
  );
}
