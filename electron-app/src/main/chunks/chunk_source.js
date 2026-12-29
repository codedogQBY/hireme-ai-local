let source = null;
export function setAppIdentity(_0x5a28be) {
  source = _0x5a28be;
}
function desktopUserAgent(_0x232c40, _0xc798d) {
  return "HireMe-Desktop/" + _0x232c40 + " (" + _0xc798d + ")";
}
const HEADER_VALUE_RE = /^[\x20-\x7e]{1,200}$/;
export function asrUpgradeHeaders(_0x4e8c23 = process.platform) {
  if (!source) {
    return {};
  }
  const { version: _0xa77fb5, deviceId: _0x5836b5 } = source();
  const _0x55ffa4 = (_0x2792bf) =>
    typeof _0x2792bf === "string" && HEADER_VALUE_RE.test(_0x2792bf);
  const _0x547370 = {};
  if (_0x55ffa4(_0xa77fb5)) {
    _0x547370["X-App-Version"] = _0xa77fb5;
    const _0x38f3b1 = desktopUserAgent(_0xa77fb5, _0x4e8c23);
    if (_0x55ffa4(_0x38f3b1)) {
      _0x547370["User-Agent"] = _0x38f3b1;
    }
  }
  if (_0x55ffa4(_0x5836b5)) {
    _0x547370["X-Device-Id"] = _0x5836b5;
  }
  return _0x547370;
}
export class ProxyFallbackRule {
  static DROPS = 3;
  static DROP_WINDOW_MS = 60000;
  static RETRY_MIN_MS = 30000;
  static RETRY_MAX_MS = 300000;
  dialFailed = false;
  drops = [];
  notBefore = 0;
  misses = 0;
  onDialFailed() {
    this.dialFailed = true;
  }
  onDrop(_0xa27c46) {
    this.drops = this.recentDrops(_0xa27c46);
    this.drops.push(_0xa27c46);
  }
  onReady() {
    this.dialFailed = false;
  }
  due(_0x22303c) {
    if (_0x22303c < this.notBefore) {
      return false;
    }
    return (
      this.dialFailed ||
      this.recentDrops(_0x22303c).length >= ProxyFallbackRule.DROPS
    );
  }
  why() {
    if (this.dialFailed) {
      return "dial";
    } else {
      return "drops";
    }
  }
  onMiss(_0x51eb13) {
    const _0x529c5c = Math.min(
      ProxyFallbackRule.RETRY_MIN_MS * 2 ** this.misses,
      ProxyFallbackRule.RETRY_MAX_MS,
    );
    this.misses = Math.min(this.misses + 1, 10);
    this.notBefore = _0x51eb13 + _0x529c5c;
    this.dialFailed = false;
    this.drops = [];
  }
  reset() {
    this.dialFailed = false;
    this.drops = [];
    this.notBefore = 0;
    this.misses = 0;
  }
  recentDrops(_0x56ac5f) {
    return this.drops.filter(
      (_0x13081a) => _0x56ac5f - _0x13081a < ProxyFallbackRule.DROP_WINDOW_MS,
    );
  }
}
export const LOOPBACK$1 = {
  BUCKET_MS: 500,
  DECIDE_BUCKETS: 3,
  SIGNAL_BUCKETS: 2,
  SILENT_PEAK: 3,
  SIGNAL_PEAK: 328,
  HOLD_MS: 3000,
  PROBE_AFTER_SILENT_MS: 3000,
  PROBE_LINGER_MS: 15000,
  STALE_MS: 1500,
  REPLAY_MS: 1500,
};
