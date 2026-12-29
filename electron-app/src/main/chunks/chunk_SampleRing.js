export class SampleRing {
  constructor(_0x525184) {
    this.cap = _0x525184;
  }
  a = [];
  next = 0;
  push(_0x30cfe3) {
    if (this.a.length < this.cap) {
      this.a.push(_0x30cfe3);
      return;
    }
    this.a[this.next] = _0x30cfe3;
    this.next = (this.next + 1) % this.cap;
  }
  get size() {
    return this.a.length;
  }
  sorted() {
    return [...this.a].sort((_0x281a4f, _0x2bb283) => _0x281a4f - _0x2bb283);
  }
}
export const ok = (_0x165f0d) =>
  typeof _0x165f0d === "number" && Number.isFinite(_0x165f0d);
export const int = (_0x4d53df) => {
  if (ok(_0x4d53df) && _0x4d53df > 0) {
    return Math.round(_0x4d53df);
  }
  return 0;
};
export const CHANNELS = ["direct", "proxy", "bridge"];
