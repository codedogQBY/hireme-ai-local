import {
  OWN_VOICE_EDGE_MAX_UNEXPLAINED_SEC,
  OWN_VOICE_EDGE_MIN_CORR,
  OWN_VOICE_MAX_UNEXPLAINED_SEC,
  OWN_VOICE_MAX_UNPREDICTED_SEC,
  OWN_VOICE_TIGHT_MIN_CORR,
  selfLeakAcoustic,
} from "./chunk_SELF_THRESHOLD.js";
export const CLUSTER_WINDOW = 20;
export const MAX_CLUSTERS = 16;
export const CLUSTER_EVICT_IDLE_MS = 120000;
export const CLUSTER_EVICT_MAX_LINES = 2;
export const ORPHAN_MAX = 12;
export const ORPHAN_TTL_MS = 180000;
const OWN_VOICE_MIN_CORR = 0.5;
export function ownVoiceShown(_0xc70730) {
  return (
    !!_0xc70730 &&
    _0xc70730.corr >= OWN_VOICE_MIN_CORR &&
    _0xc70730.unexplainedSec <= OWN_VOICE_MAX_UNEXPLAINED_SEC &&
    _0xc70730.edgeCorr >= OWN_VOICE_EDGE_MIN_CORR &&
    _0xc70730.tightCorr >= OWN_VOICE_TIGHT_MIN_CORR &&
    _0xc70730.edgeUnexplainedSec <= OWN_VOICE_EDGE_MAX_UNEXPLAINED_SEC &&
    _0xc70730.unpredictedSec <= OWN_VOICE_MAX_UNPREDICTED_SEC
  );
}
export function cosine(_0xbd01aa, _0xa926eb) {
  if (_0xbd01aa.length !== _0xa926eb.length || _0xbd01aa.length === 0) {
    return 0;
  }
  let _0x595f93 = 0;
  let _0x597782 = 0;
  let _0x11b778 = 0;
  for (let _0x4311d3 = 0; _0x4311d3 < _0xbd01aa.length; _0x4311d3++) {
    _0x595f93 += _0xbd01aa[_0x4311d3] * _0xa926eb[_0x4311d3];
    _0x597782 += _0xbd01aa[_0x4311d3] * _0xbd01aa[_0x4311d3];
    _0x11b778 += _0xa926eb[_0x4311d3] * _0xa926eb[_0x4311d3];
  }
  if (_0x597782 < 1e-12 || _0x11b778 < 1e-12) {
    return 0;
  }
  return _0x595f93 / (Math.sqrt(_0x597782) * Math.sqrt(_0x11b778));
}
export function maxCosine(_0x134153, _0x4863b0) {
  if (_0x4863b0.length === 0) {
    return null;
  }
  let _0xbca208 = -1;
  for (const _0x1dc9b4 of _0x4863b0) {
    const _0x32a850 = cosine(_0x134153, _0x1dc9b4);
    if (_0x32a850 > _0xbca208) {
      _0xbca208 = _0x32a850;
    }
  }
  return _0xbca208;
}
export function tagFor(_0x2e7d77) {
  const _0x5da68c = (_0x23e662) => String.fromCharCode(65 + _0x23e662);
  if (_0x2e7d77 < 26) {
    return _0x5da68c(_0x2e7d77);
  } else {
    return tagFor(Math.floor(_0x2e7d77 / 26) - 1) + _0x5da68c(_0x2e7d77 % 26);
  }
}
export class RuleBook {
  constructor(_0x1181fc = (_0x21bc23) => _0x21bc23) {
    this.resolve = _0x1181fc;
  }
  rules = new Map();
  strictOn = false;
  ver = 0;
  get version() {
    return this.ver;
  }
  get strict() {
    return this.strictOn;
  }
  set strict(_0x2f60da) {
    if (this.strictOn === !!_0x2f60da) {
      return;
    }
    this.strictOn = !!_0x2f60da;
    this.ver++;
  }
  ruleOf(_0x58ee9f) {
    return this.rules.get(this.resolve(_0x58ee9f)) ?? null;
  }
  set(_0x120daa, _0x165313) {
    const _0x475b48 = this.resolve(_0x120daa);
    if (_0x165313) {
      this.rules.set(_0x475b48, _0x165313);
    } else {
      this.rules.delete(_0x475b48);
    }
    this.ver++;
  }
  resetAll() {
    this.rules.clear();
    this.ver++;
  }
  any() {
    return this.rules.size > 0;
  }
  onlyMode() {
    for (const _0x17504b of this.rules.values()) {
      if (_0x17504b === "answer") {
        return true;
      }
    }
    return false;
  }
  answered(_0x38acc9) {
    const _0x9e0f06 = this.ruleOf(_0x38acc9);
    if (this.onlyMode()) {
      return _0x9e0f06 === "answer";
    } else {
      return _0x9e0f06 !== "mute";
    }
  }
  onMerge(_0x1ce55f, _0x368ff4) {
    const _0x273e6e = this.rules.get(_0x1ce55f) ?? null;
    const _0x567fe3 = this.rules.get(_0x368ff4) ?? null;
    this.rules.delete(_0x1ce55f);
    const _0x3fc2cb =
      _0x273e6e === _0x567fe3
        ? _0x273e6e
        : _0x273e6e === "answer" || _0x567fe3 === "answer"
          ? "answer"
          : (_0x273e6e ?? _0x567fe3);
    if (_0x3fc2cb) {
      this.rules.set(_0x368ff4, _0x3fc2cb);
    } else {
      this.rules.delete(_0x368ff4);
    }
  }
  entries() {
    return [...this.rules.entries()];
  }
  clear() {
    this.rules.clear();
    this.strictOn = false;
    this.ver++;
  }
}
export function selfLeakOk(
  _0x32df79,
  _0x492a16,
  _0x1f2c28,
  _0x854048,
  _0x6ee1b3,
  _0x4de159,
  _0x53b491,
) {
  return (
    selfLeakAcoustic(
      _0x32df79,
      _0x492a16,
      _0x1f2c28,
      _0x854048,
      _0x6ee1b3,
      _0x4de159,
    ) && ownVoiceShown(_0x53b491)
  );
}
