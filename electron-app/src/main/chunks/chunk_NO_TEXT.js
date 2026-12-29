const NO_TEXT = {
  HEARD_SECS: 60,
  LOUD_SECS: 30,
  LOUD_DBFS: -40,
  MIN_GAP_MS: 750,
};
const NO_TEXT_LOUD_RMS = 10 ** (NO_TEXT.LOUD_DBFS / 20) * 32767;
export class NoTextGuard {
  heard = 0;
  loud = [];
  text = false;
  shown = false;
  lastAt = -Infinity;
  window(_0xcaaa1, _0x19c03f, _0x590c57) {
    if (this.text || this.shown || !_0x19c03f || !(_0xcaaa1 >= 0)) {
      return;
    }
    if (_0x590c57 - this.lastAt < NO_TEXT.MIN_GAP_MS) {
      return;
    }
    this.lastAt = _0x590c57;
    this.heard++;
    if (_0xcaaa1 >= NO_TEXT_LOUD_RMS && this.loud.length < 3600) {
      this.loud.push(_0xcaaa1);
    }
  }
  sawText() {
    this.text = true;
    this.loud = [];
  }
  due() {
    return (
      !this.text &&
      !this.shown &&
      this.heard >= NO_TEXT.HEARD_SECS &&
      this.loud.length >= NO_TEXT.LOUD_SECS
    );
  }
  markShown() {
    this.shown = true;
    const _0x53799f = this.facts();
    this.loud = [];
    return _0x53799f;
  }
  facts() {
    const _0x5e064c = [...this.loud].sort(
      (_0x41fc7e, _0x1647f) => _0x41fc7e - _0x1647f,
    );
    const _0x2b852b = _0x5e064c.length
      ? _0x5e064c[Math.floor(_0x5e064c.length / 2)]
      : 0;
    return {
      heardSecs: this.heard,
      loudSecs: this.loud.length,
      loudDbfs:
        _0x2b852b > 0
          ? Math.round(Math.log10(_0x2b852b / 32767) * 20 * 10) / 10
          : -120,
    };
  }
}
