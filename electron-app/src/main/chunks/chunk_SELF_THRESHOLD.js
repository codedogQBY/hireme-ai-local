import {
  MIXED_MIN_VOICED_SEC,
  SELF_SYS_THRESHOLD,
  SUPPRESS_MIN_VOICED_SEC,
} from "./chunk_SELF_SYS_THRESHOLD.js";
export const SELF_THRESHOLD = 0.5;
const CLUSTER_DISTINCT_COS = 0.45;
const CLUSTER_PLAUSIBLE_COS = 0.4;
export const CLUSTER_MATURE_MEMBERS = 3;
export const OWN_VOICE_MAX_UNEXPLAINED_SEC = 0.3;
export const OWN_VOICE_EDGE_MIN_CORR = 0.5;
export const OWN_VOICE_EDGE_MAX_UNEXPLAINED_SEC = 0.1;
export const OWN_VOICE_TIGHT_MIN_CORR = 0.5;
export const OWN_VOICE_MAX_UNPREDICTED_SEC = 0;
function weakness(_0x5ec300, _0x5b4e01, _0x69675d = () => false) {
  if (!_0x5ec300.marked) {
    return "unmarked";
  }
  if (!_0x5ec300.single) {
    return "mixed";
  }
  if (_0x5ec300.voicedSec < SUPPRESS_MIN_VOICED_SEC) {
    return "short";
  }
  if (_0x5ec300.members < CLUSTER_MATURE_MEMBERS) {
    return "immature";
  }
  for (const [_0x54782c, _0x31a6d3] of _0x5ec300.near) {
    if (_0x5b4e01.answered(_0x54782c) && _0x31a6d3 >= CLUSTER_DISTINCT_COS) {
      return "near";
    }
  }
  for (const [_0x2bd9d2, , _0x49ffbf] of _0x5ec300.scores) {
    if (
      !_0x69675d(_0x2bd9d2) &&
      _0x5b4e01.answered(_0x2bd9d2) &&
      _0x49ffbf >= CLUSTER_PLAUSIBLE_COS
    ) {
      return "plausible";
    }
  }
  if (_0x5ec300.voicedSec >= MIXED_MIN_VOICED_SEC) {
    if (!_0x5ec300.head) {
      return "head";
    }
    for (const [_0x34ef0e, _0x46c6ee] of _0x5ec300.head) {
      if (
        !_0x69675d(_0x34ef0e) &&
        _0x5b4e01.answered(_0x34ef0e) &&
        _0x46c6ee >= CLUSTER_PLAUSIBLE_COS
      ) {
        return "head";
      }
    }
  }
  return null;
}
export function selfLeakAcoustic(
  _0x548672,
  _0x104bcf,
  _0x1e168a,
  _0x31bcea,
  _0x4448a5,
  _0x5a759f,
) {
  if (_0x548672.kind !== "speaker" || _0x548672.conf !== "high" || !_0x104bcf) {
    return false;
  }
  if (_0x1e168a.ruleOf(_0x548672.cluster) !== null) {
    return false;
  }
  if (weakness(_0x104bcf, _0x1e168a, _0x31bcea) !== null) {
    return false;
  }
  if (_0x4448a5 === null || _0x4448a5 < SELF_SYS_THRESHOLD) {
    return false;
  }
  if (
    _0x104bcf.voicedSec >= MIXED_MIN_VOICED_SEC &&
    (_0x5a759f === null || _0x5a759f < SELF_THRESHOLD)
  ) {
    return false;
  }
  return true;
}
export function decide(_0x464cfa, _0xc08310, _0x2294c1) {
  if (!_0x464cfa || _0x464cfa.kind === "unknown") {
    return {
      decision: "answer",
      row: "unknown",
    };
  }
  if (_0x464cfa.kind === "me") {
    return {
      decision: "self",
      row: "self",
    };
  }
  if (_0x2294c1.answered(_0x464cfa.cluster)) {
    return {
      decision: "answer",
      row: "answered",
    };
  }
  if (_0x464cfa.conf === "inherited" || !_0xc08310) {
    return {
      decision: "answer",
      row: "inherited",
    };
  }
  const _0x585ed7 = weakness(_0xc08310, _0x2294c1);
  const _0x3e7f05 = _0x2294c1.strict && _0xc08310.marked && _0xc08310.single;
  if (_0x464cfa.conf === "low") {
    return {
      decision: _0x3e7f05 ? "context" : "answer",
      row: "low",
      ...(_0x585ed7
        ? {
            weak: _0x585ed7,
          }
        : {}),
    };
  }
  if (_0x585ed7) {
    return {
      decision: _0x3e7f05 ? "context" : "answer",
      row: "weak",
      weak: _0x585ed7,
    };
  }
  return {
    decision: "context",
    row: "suppress",
  };
}
