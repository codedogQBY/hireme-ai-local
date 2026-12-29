import { PreRollRing } from "./chunk_pcmMs.js";
export const ASR_UNREACHABLE_CODE = "asr_unreachable";
export class AsrUnreachableError extends Error {
  code = ASR_UNREACHABLE_CODE;
  constructor(_0x596ffc) {
    super("ASR unreachable: " + (_0x596ffc?.message || _0x596ffc));
    this.name = "AsrUnreachableError";
    this.cause = _0x596ffc;
  }
}
export class VoiceLevelMeter {
  constructor(_0x21f771, _0x2030b7) {
    this.burstVoicedMs = _0x21f771;
    this.burstSpanMs = _0x2030b7;
  }
  static SUB_SAMPLES = 256;
  static MIN_SUB_SAMPLES = 32;
  static FLOOR_WINDOW = 1024;
  static FLOOR_RECOMPUTE = 64;
  static FLOOR_MIN = 128;
  static T_ABS = 0.002;
  static T_CAP = 0.018;
  static NOISE_RATIO = 3;
  floor = 0;
  levels = new Float64Array(VoiceLevelMeter.FLOOR_WINDOW);
  levelCount = 0;
  levelIdx = 0;
  sinceFloor = 0;
  winMs = [];
  winVoiced = [];
  winTotal = 0;
  winVoicedMs = 0;
  get threshold() {
    const _0x3e5e26 = VoiceLevelMeter;
    return Math.max(
      _0x3e5e26.T_ABS,
      Math.min(this.floor * _0x3e5e26.NOISE_RATIO, _0x3e5e26.T_CAP),
    );
  }
  get floorReady() {
    return this.levelCount >= VoiceLevelMeter.FLOOR_MIN;
  }
  get voicedMs() {
    return this.winVoicedMs;
  }
  push(_0x45e5df) {
    const _0x5b4606 = VoiceLevelMeter;
    const _0x530cc6 = _0x45e5df.length >> 1;
    let _0x59e45d = false;
    for (
      let _0x31ad5a = 0;
      _0x31ad5a < _0x530cc6;
      _0x31ad5a += _0x5b4606.SUB_SAMPLES
    ) {
      const _0x1c4eab = Math.min(_0x5b4606.SUB_SAMPLES, _0x530cc6 - _0x31ad5a);
      if (_0x1c4eab < _0x5b4606.MIN_SUB_SAMPLES) {
        break;
      }
      let _0x1e0328 = 0;
      for (
        let _0x40c80d = _0x31ad5a;
        _0x40c80d < _0x31ad5a + _0x1c4eab;
        _0x40c80d++
      ) {
        const _0x2a08a6 = _0x45e5df.readInt16LE(_0x40c80d * 2);
        _0x1e0328 += _0x2a08a6 * _0x2a08a6;
      }
      const _0x275fcd = Math.sqrt(_0x1e0328 / _0x1c4eab) / 32768;
      const _0x3a4658 = _0x275fcd > this.threshold;
      this.noteLevel(_0x275fcd);
      if (this.addToWindow(_0x1c4eab / 16, _0x3a4658)) {
        _0x59e45d = true;
      }
    }
    return _0x59e45d;
  }
  resetBurst() {
    this.winMs = [];
    this.winVoiced = [];
    this.winTotal = 0;
    this.winVoicedMs = 0;
  }
  addToWindow(_0xc234b1, _0xe7175d) {
    this.winMs.push(_0xc234b1);
    this.winVoiced.push(_0xe7175d);
    this.winTotal += _0xc234b1;
    if (_0xe7175d) {
      this.winVoicedMs += _0xc234b1;
    }
    while (this.winTotal > this.burstSpanMs && this.winMs.length > 1) {
      const _0x377b82 = this.winMs.shift();
      if (this.winVoiced.shift()) {
        this.winVoicedMs -= _0x377b82;
      }
      this.winTotal -= _0x377b82;
    }
    return this.winVoicedMs >= this.burstVoicedMs;
  }
  noteLevel(_0xb6314f) {
    const _0x2c2c78 = VoiceLevelMeter;
    this.levels[this.levelIdx] = _0xb6314f;
    this.levelIdx = (this.levelIdx + 1) % _0x2c2c78.FLOOR_WINDOW;
    if (this.levelCount < _0x2c2c78.FLOOR_WINDOW) {
      this.levelCount++;
    }
    if (
      ++this.sinceFloor < _0x2c2c78.FLOOR_RECOMPUTE ||
      this.levelCount < _0x2c2c78.FLOOR_MIN
    ) {
      return;
    }
    this.sinceFloor = 0;
    const _0x5d6f53 = this.levels.slice(0, this.levelCount).sort();
    this.floor = _0x5d6f53[Math.floor(this.levelCount * 0.1)];
  }
}
export class AsrSilenceGate {
  constructor(_0x4f427f) {
    this.afterMs = _0x4f427f;
    this.meter = new VoiceLevelMeter(
      AsrSilenceGate.BURST_VOICED_MS,
      AsrSilenceGate.BURST_SPAN_MS,
    );
  }
  static PREROLL_MS = 1500;
  static BURST_VOICED_MS = 160;
  static BURST_SPAN_MS = 500;
  static GAP_RESET_MS = 2000;
  state = "open";
  textSinceOpen = false;
  meter;
  quietSince = 0;
  lastChunkAt = -1;
  ring = new PreRollRing(() => AsrSilenceGate.PREROLL_MS);
  onChunk(_0x17634f, _0x376d4c, _0x538cd8) {
    const _0x42d3c7 =
      this.lastChunkAt < 0 ||
      _0x17634f - this.lastChunkAt > AsrSilenceGate.GAP_RESET_MS;
    this.lastChunkAt = _0x17634f;
    if (_0x42d3c7) {
      this.meter.resetBurst();
    }
    const _0x3caa01 = _0x538cd8.injected ? false : this.meter.push(_0x376d4c);
    this.ring.keep(_0x376d4c);
    if (this.state === "open") {
      if (_0x42d3c7 || _0x3caa01 || _0x538cd8.busy) {
        this.quietSince = _0x17634f;
        return "none";
      }
      if (_0x17634f - this.quietSince >= this.afterMs && _0x538cd8.canClose) {
        this.state = "closed";
        this.nearCandidate = false;
        return "close";
      }
      return "none";
    }
    if (this.state === "closed" && _0x3caa01) {
      this.nearCandidate = false;
      this.state = "opening";
      return "reopen";
    }
    if (this.state === "closed" && !_0x538cd8.injected) {
      this.noteNearMiss();
    }
    return "none";
  }
  nearMisses = 0;
  nearCandidate = false;
  noteNearMiss() {
    const _0x3bed27 = this.meter.voicedMs;
    const _0x3166d6 = AsrSilenceGate.BURST_VOICED_MS / 2;
    if (_0x3bed27 >= _0x3166d6) {
      this.nearCandidate = true;
    } else if (_0x3bed27 < _0x3166d6 / 2 && this.nearCandidate) {
      this.nearCandidate = false;
      this.nearMisses++;
    }
  }
  onTranscript(_0x363062) {
    this.textSinceOpen = true;
    if (this.state === "open") {
      this.quietSince = _0x363062;
    }
  }
  onReady(_0x3e8ada) {
    if (this.state !== "opening") {
      return;
    }
    this.state = "open";
    this.quietSince = _0x3e8ada;
    this.textSinceOpen = false;
  }
  quietMs(_0x14f5dc) {
    if (this.state === "open") {
      return Math.max(0, _0x14f5dc - this.quietSince);
    } else {
      return 0;
    }
  }
  closeNow() {
    if (this.state !== "open") {
      return false;
    }
    this.state = "closed";
    this.nearCandidate = false;
    return true;
  }
  wake(_0x3d84b6) {
    if (this.state === "closed") {
      this.state = "opening";
      return "reopen";
    }
    if (this.state === "open") {
      this.quietSince = _0x3d84b6;
    }
    return "none";
  }
  takePreRoll() {
    return this.ring.take();
  }
  get preRollMs() {
    return this.ring.ms;
  }
  reset(_0x4059b8) {
    this.state = "open";
    this.quietSince = _0x4059b8;
    this.ring.take();
  }
}
