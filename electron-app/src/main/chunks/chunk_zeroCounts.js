import { SPEECH_FOLLOWUP } from "./chunk_MIN_ANSWER_UNITS.js";
import { meaningfulChars, speechKey } from "./chunk_SEGMENT_SPLIT.js";
const zeroCounts = () => ({
  utterances: 0,
  duringAnswer: 0,
  fillers: 0,
  manual: 0,
  fired: 0,
  coalesced: 0,
  heldBusy: 0,
  heldCap: 0,
  heldBackoff: 0,
  short: 0,
  same: 0,
  rateLimited: 0,
});
export class SpeechFollowUpScheduler {
  constructor(_0xab513a, _0x4a6369 = SPEECH_FOLLOWUP) {
    this.deps = _0xab513a;
    this.cfg = _0x4a6369;
  }
  pending = [];
  lastSpeechAt = -Infinity;
  lastFireAt = -Infinity;
  lastSentKey = "";
  backoffUntil = 0;
  backoffStep = 0;
  timer = null;
  hasTimer = false;
  c = zeroCounts();
  noteSpeech(_0x2b2568) {
    const _0x2e0d5d = String(_0x2b2568 || "").trim();
    if (this.deps.answerMode() === "manual") {
      this.c.manual++;
      return "manual";
    }
    if (meaningfulChars(_0x2e0d5d) === 0) {
      this.c.fillers++;
      return "filler";
    }
    this.c.utterances++;
    if (this.deps.isBusy()) {
      this.c.duringAnswer++;
    }
    this.pending.push(_0x2e0d5d);
    this.trimPending();
    this.lastSpeechAt = this.deps.now();
    this.armAt(this.lastSpeechAt + this.cfg.DEBOUNCE_MS);
    return "accepted";
  }
  answerEnded() {
    if (!this.pending.length) {
      return;
    }
    this.armAt(
      Math.max(this.deps.now(), this.lastSpeechAt + this.cfg.DEBOUNCE_MS),
    );
  }
  takePending() {
    const _0x3b11d7 = this.pendingText();
    this.pending = [];
    this.disarm();
    return _0x3b11d7;
  }
  noteRateLimited(_0x3e1456) {
    this.c.rateLimited++;
    const _0x457856 =
      _0x3e1456 !== null && Number.isFinite(_0x3e1456) && _0x3e1456 >= 0
        ? Math.min(_0x3e1456, this.cfg.RETRY_AFTER_MAX_MS)
        : Math.min(
            this.cfg.BACKOFF_FIRST_MS * 2 ** this.backoffStep,
            this.cfg.BACKOFF_MAX_MS,
          );
    this.backoffStep++;
    this.backoffUntil = Math.max(
      this.backoffUntil,
      this.deps.now() + _0x457856,
    );
    return _0x457856;
  }
  noteRequestOk() {
    this.backoffStep = 0;
    this.backoffUntil = 0;
  }
  backoffRemainingMs() {
    return Math.max(0, this.backoffUntil - this.deps.now());
  }
  counts() {
    return {
      ...this.c,
    };
  }
  summary() {
    const _0xa20357 = this.c;
    return (
      "utterances=" +
      _0xa20357.utterances +
      " (during an answer " +
      _0xa20357.duringAnswer +
      ") fired=" +
      _0xa20357.fired +
      " coalesced=" +
      _0xa20357.coalesced +
      " held busy/cap/backoff=" +
      _0xa20357.heldBusy +
      "/" +
      _0xa20357.heldCap +
      "/" +
      _0xa20357.heldBackoff +
      " short=" +
      _0xa20357.short +
      " same=" +
      _0xa20357.same +
      " fillers=" +
      _0xa20357.fillers +
      " manual=" +
      _0xa20357.manual +
      " 429=" +
      _0xa20357.rateLimited
    );
  }
  reset() {
    this.disarm();
    this.pending = [];
    this.lastSpeechAt = -Infinity;
    this.lastFireAt = -Infinity;
    this.lastSentKey = "";
    this.backoffUntil = 0;
    this.backoffStep = 0;
    this.c = zeroCounts();
  }
  pendingText() {
    return this.pending.join(" ").trim();
  }
  trimPending() {
    let _0x516380 = this.pending.reduce(
      (_0x702acb, _0x1d8e34) => _0x702acb + _0x1d8e34.length + 1,
      0,
    );
    while (this.pending.length > 1 && _0x516380 > this.cfg.PENDING_MAX_CHARS) {
      _0x516380 -= this.pending.shift().length + 1;
    }
  }
  armAt(_0x37a89c) {
    this.disarm();
    this.hasTimer = true;
    this.timer = this.deps.setTimer(
      () => {
        this.hasTimer = false;
        this.timer = null;
        this.evaluate();
      },
      Math.max(0, _0x37a89c - this.deps.now()),
    );
  }
  disarm() {
    if (this.hasTimer) {
      this.deps.clearTimer(this.timer);
    }
    this.hasTimer = false;
    this.timer = null;
  }
  evaluate() {
    if (!this.pending.length) {
      return;
    }
    if (this.deps.answerMode() === "manual") {
      this.c.manual++;
      this.pending = [];
      return;
    }
    if (this.deps.isBusy()) {
      this.c.heldBusy++;
      return;
    }
    const _0x357244 = this.deps.now();
    const _0x476694 = this.lastSpeechAt + this.cfg.DEBOUNCE_MS;
    if (_0x357244 < _0x476694) {
      return this.armAt(_0x476694);
    }
    if (_0x357244 < this.backoffUntil) {
      this.c.heldBackoff++;
      return this.armAt(this.backoffUntil);
    }
    const _0x3e98c8 = this.lastFireAt + this.cfg.MIN_GAP_MS;
    if (_0x357244 < _0x3e98c8) {
      this.c.heldCap++;
      return this.armAt(_0x3e98c8);
    }
    const _0x521cbd = this.pendingText();
    if (meaningfulChars(_0x521cbd) < this.cfg.MIN_NEW_CHARS) {
      this.c.short++;
      return;
    }
    const _0x292b86 = speechKey(_0x521cbd);
    const _0x464314 = this.pending.length;
    this.pending = [];
    if (_0x292b86 === this.lastSentKey) {
      this.c.same++;
      return;
    }
    this.lastSentKey = _0x292b86;
    this.lastFireAt = _0x357244;
    this.c.fired++;
    this.c.coalesced += _0x464314 - 1;
    this.deps.fire(_0x521cbd);
  }
}
