import { COMPILED_API_BASES } from "./chunk_PRIMARY_API_BASE.js";
function normalizeBase(_0x47d34d) {
  if (typeof _0x47d34d !== "string") {
    return "";
  }
  const _0x5c0f68 = _0x47d34d.trim();
  if (!_0x5c0f68) {
    return "";
  }
  try {
    const _0x23e838 = new URL(_0x5c0f68);
    if (_0x23e838.protocol !== "https:" && _0x23e838.protocol !== "http:") {
      return "";
    }
    if (
      _0x23e838.username ||
      _0x23e838.password ||
      _0x23e838.search ||
      _0x23e838.hash
    ) {
      return "";
    }
    return (_0x23e838.origin + _0x23e838.pathname).replace(/\/+$/, "");
  } catch {
    return "";
  }
}
export function resolveApiBaseConfig(_0x536d51) {
  const _0x258578 = normalizeBase(_0x536d51);
  if (!_0x258578) {
    return {
      candidates: [...COMPILED_API_BASES],
      failover: true,
    };
  }
  if (COMPILED_API_BASES.includes(_0x258578)) {
    return {
      candidates: [
        _0x258578,
        ...COMPILED_API_BASES.filter((_0x1dea5c) => _0x1dea5c !== _0x258578),
      ],
      failover: true,
    };
  }
  return {
    candidates: [_0x258578],
    failover: false,
  };
}
