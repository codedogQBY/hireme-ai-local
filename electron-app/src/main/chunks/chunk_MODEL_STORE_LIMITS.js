export const MODEL_STORE_LIMITS = {
  IDLE_TIMEOUT_MS: 30000,
  MAX_REDIRECTS: 5,
};
export class ModelStoreError extends Error {
  constructor(_0x4bcfcf, _0x1bb211) {
    super(_0x1bb211);
    this.code = _0x4bcfcf;
  }
}
export const MANIFEST = "manifest.json";
const MIN_TOTAL_MEM = 8053063680;
export function localAsrEligibility(_0x3925f6) {
  if (_0x3925f6.mas) {
    return {
      ok: false,
      reason: "store",
    };
  }
  const _0xfbff2a =
    (_0x3925f6.platform === "win32" && _0x3925f6.arch === "x64") ||
    (_0x3925f6.platform === "darwin" && _0x3925f6.arch === "arm64");
  if (!_0xfbff2a) {
    return {
      ok: false,
      reason: "platform",
    };
  }
  if (!(_0x3925f6.totalMem >= MIN_TOTAL_MEM)) {
    return {
      ok: false,
      reason: "memory",
    };
  }
  return {
    ok: true,
  };
}
export function parseAsrLocalOffer(_0x1359e1) {
  const _0x3d4889 =
    _0x1359e1 && typeof _0x1359e1 === "object" ? _0x1359e1.asrLocal : undefined;
  if (!_0x3d4889 || typeof _0x3d4889 !== "object") {
    return false;
  }
  const _0x339dcd = _0x3d4889;
  return _0x339dcd.offer === true || _0x339dcd.mode === "fallback";
}
