const MS_HISTOGRAM = {
  BUCKET_MS: 10,
  MAX_MS: 10000,
};
export class MsHistogram {
  counts = new Uint32Array(MS_HISTOGRAM.MAX_MS / MS_HISTOGRAM.BUCKET_MS + 2);
  n = 0;
  max = 0;
  add(_0x1feb9f) {
    if (typeof _0x1feb9f !== "number" || !Number.isFinite(_0x1feb9f)) {
      return;
    }
    const _0x4eca17 = Math.max(0, _0x1feb9f);
    const _0xd68c77 = this.counts.length - 1;
    this.counts[
      Math.min(_0xd68c77, Math.ceil(_0x4eca17 / MS_HISTOGRAM.BUCKET_MS))
    ]++;
    this.n++;
    if (_0x4eca17 > this.max) {
      this.max = _0x4eca17;
    }
  }
  get count() {
    return this.n;
  }
  percentile(_0x2c5b9f) {
    if (this.n === 0) {
      return -1;
    }
    const _0x2162cb = Math.min(
      this.n,
      Math.max(1, Math.ceil(_0x2c5b9f * this.n)),
    );
    const _0x18c11e = this.counts.length - 1;
    let _0x441e4c = 0;
    for (let _0x476eb7 = 0; _0x476eb7 < _0x18c11e; _0x476eb7++) {
      _0x441e4c += this.counts[_0x476eb7];
      if (_0x441e4c >= _0x2162cb) {
        return Math.round(
          Math.min(_0x476eb7 * MS_HISTOGRAM.BUCKET_MS, this.max),
        );
      }
    }
    return Math.round(this.max);
  }
}
