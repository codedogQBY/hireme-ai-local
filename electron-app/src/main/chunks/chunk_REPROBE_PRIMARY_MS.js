import { REPROBE_DIRECT_MS } from "./chunk_FAILURE_PROBE_MIN_GAP_MS.js";
const REPROBE_PRIMARY_MS = 1800000;
const STICKY_TTL_MS = 604800000;
export const TIMED_OUT = "TimeoutError";
export function ranOutOfTime(_0x1de4ee, _0x1694c7) {
  return (
    (_0x1694c7?.aborted ? _0x1694c7.reason : _0x1de4ee)?.name === TIMED_OUT
  );
}
export function mayRetryOnOtherBase(_0x144df8, _0x29e1a9, _0x12fb1b) {
  if (_0x29e1a9 !== "network") {
    return false;
  }
  const _0x5ec179 = (_0x144df8 || "GET").toUpperCase();
  return (
    _0x5ec179 === "GET" ||
    _0x5ec179 === "HEAD" ||
    _0x12fb1b?.repeatSafe === true
  );
}
export function initialBase(_0x167b79, _0x2f6998, _0x52012e) {
  const _0x318061 = _0x167b79.candidates[0];
  if (!_0x167b79.failover || !_0x2f6998 || typeof _0x2f6998 !== "object") {
    return _0x318061;
  }
  const _0x1f0a87 = _0x2f6998;
  if (
    _0x1f0a87.v !== 1 ||
    typeof _0x1f0a87.base !== "string" ||
    typeof _0x1f0a87.at !== "number" ||
    !Number.isFinite(_0x1f0a87.at)
  ) {
    return _0x318061;
  }
  if (!_0x167b79.candidates.includes(_0x1f0a87.base)) {
    return _0x318061;
  }
  const _0x11ad8b = _0x52012e - _0x1f0a87.at;
  if (_0x11ad8b < 0 || _0x11ad8b >= STICKY_TTL_MS) {
    return _0x318061;
  }
  return _0x1f0a87.base;
}
export function chooseBase(_0x2eecde, _0x333d71, _0xc2c5d6) {
  for (const _0x480320 of _0x2eecde) {
    if (_0x333d71.has(_0x480320)) {
      return _0x480320;
    }
  }
  return _0xc2c5d6;
}
export function reprobeDelayMs(_0x2f15b7, _0x570173, _0x25ba66 = false) {
  if (!_0x2f15b7.failover) {
    return null;
  }
  if (_0x25ba66) {
    return REPROBE_DIRECT_MS;
  }
  if (_0x570173 === _0x2f15b7.candidates[0]) {
    return null;
  } else {
    return REPROBE_PRIMARY_MS;
  }
}
