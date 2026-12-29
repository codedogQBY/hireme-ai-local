import { setProxyTlsMode } from "./chunk_tls.js";
let persist = null;
export function setProxyTlsPersist(_0xd96c24) {
  persist = _0xd96c24;
}
export function applyProxyTlsFeatures(_0x2a6ca1, _0x1daed0 = {}) {
  if (!_0x2a6ca1 || typeof _0x2a6ca1 !== "object") {
    return;
  }
  const _0x17e450 = _0x2a6ca1.proxyTls;
  if (
    _0x1daed0.explicitOnly &&
    _0x17e450 !== "strict" &&
    _0x17e450 !== "legacy"
  ) {
    return;
  }
  const _0x2f0285 = setProxyTlsMode(_0x17e450);
  try {
    persist?.(_0x2f0285);
  } catch {}
}
