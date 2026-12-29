const VOICED_LEVEL = {
  VOICED_RMS: 150 / 32768,
  NOISE_RATIO: 3,
  NOISE_CAP: (150 / 32768) * 4,
  NOISE_WINDOW: 200,
  NOISE_MIN: 20,
  NOISE_RECOMPUTE: 20,
};
const DIGITAL_SILENCE_RMS = 1 / 32768;
export class VoicedLevel {
  levels = new Float64Array(VOICED_LEVEL.NOISE_WINDOW);
  levelCount = 0;
  levelIdx = 0;
  sinceFloor = 0;
  floor = 0;
  get noiseFloor() {
    return this.floor;
  }
  get calibrated() {
    return this.levelCount >= VOICED_LEVEL.NOISE_MIN;
  }
  observe(_0x4afbe5) {
    this.note(_0x4afbe5);
    return _0x4afbe5 > this.threshold();
  }
  threshold() {
    const _0x1eeeee = VOICED_LEVEL;
    return Math.max(
      _0x1eeeee.VOICED_RMS,
      Math.min(this.floor * _0x1eeeee.NOISE_RATIO, _0x1eeeee.NOISE_CAP),
    );
  }
  soundThreshold() {
    const _0x5a5992 = VOICED_LEVEL;
    const _0x45e21d = [];
    for (let _0x351053 = 0; _0x351053 < this.levelCount; _0x351053++) {
      if (this.levels[_0x351053] >= DIGITAL_SILENCE_RMS) {
        _0x45e21d.push(this.levels[_0x351053]);
      }
    }
    if (_0x45e21d.length < _0x5a5992.NOISE_MIN) {
      return -1;
    }
    _0x45e21d.sort((_0x5c39d3, _0x14b729) => _0x5c39d3 - _0x14b729);
    return Math.max(
      _0x5a5992.VOICED_RMS,
      Math.min(
        _0x45e21d[Math.floor(_0x45e21d.length * 0.1)] * _0x5a5992.NOISE_RATIO,
        _0x5a5992.NOISE_CAP,
      ),
    );
  }
  note(_0x30ffc8) {
    const _0x916374 = VOICED_LEVEL.NOISE_WINDOW;
    this.levels[this.levelIdx] = _0x30ffc8;
    this.levelIdx = (this.levelIdx + 1) % _0x916374;
    if (this.levelCount < _0x916374) {
      this.levelCount++;
    }
    if (
      ++this.sinceFloor < VOICED_LEVEL.NOISE_RECOMPUTE ||
      this.levelCount < VOICED_LEVEL.NOISE_MIN
    ) {
      return;
    }
    this.sinceFloor = 0;
    const _0x22e525 = Array.from(this.levels.subarray(0, this.levelCount)).sort(
      (_0x1de44f, _0x1be010) => _0x1de44f - _0x1be010,
    );
    this.floor = _0x22e525[Math.floor(_0x22e525.length * 0.1)];
  }
}
