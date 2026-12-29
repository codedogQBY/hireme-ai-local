import { PAUSE_MARKS } from "./chunk_PAUSE_MARKS.js";
export const PAYERS = ["pro", "plan", "trial", "credits"];
const EPOCH_S_MIN = 1000000000;
const EPOCH_S_MAX = 100000000000;
export const isEpochS = (_0x280095) =>
  typeof _0x280095 === "number" &&
  Number.isFinite(_0x280095) &&
  _0x280095 > EPOCH_S_MIN &&
  _0x280095 < EPOCH_S_MAX;
export const pauseTextOrNull = (_0xc93419) => {
  if (
    typeof _0xc93419 === "string" &&
    PAUSE_MARKS.some((_0x3ce797) => _0xc93419.trimStart().startsWith(_0x3ce797))
  ) {
    return _0xc93419.trim();
  }
  return null;
};
export const RENEWAL_WARN_MS = 300000;
export const RECHECK_DEFAULT_SEC = 15;
export const RECHECK_MIN_SEC = 5;
