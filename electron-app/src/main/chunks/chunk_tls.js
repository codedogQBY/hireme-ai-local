import { PROXY_CERT_NAMES } from "./chunk_PROXY_CERT_NAMES.js";
import tls from "tls";
export const LOCAL_UID = "local";
export const LOCAL_EMAIL = "本地模式";
export const LOCAL_TOKEN =
  "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJ1c2VySWQiOiJsb2NhbCJ9.local";
export function checkPinnedIdentity(_0x37d90b, _0x4d3f7e) {
  try {
    let _0x302dc7;
    for (const _0x3b1548 of PROXY_CERT_NAMES) {
      const _0x4b7397 = tls.checkServerIdentity(_0x3b1548, _0x4d3f7e);
      if (!_0x4b7397) {
        return undefined;
      }
      _0x302dc7 = _0x302dc7 || _0x4b7397;
    }
    if (!tls.checkServerIdentity(_0x37d90b, _0x4d3f7e)) {
      return undefined;
    }
    return _0x302dc7;
  } catch (_0x27f005) {
    if (_0x27f005 instanceof Error) {
      return _0x27f005;
    } else {
      return new Error(String(_0x27f005));
    }
  }
}
function strictCaList(_0x550016 = tls) {
  const _0x1ba7ac = _0x550016.getCACertificates;
  if (typeof _0x1ba7ac !== "function") {
    return undefined;
  }
  let _0x184df6;
  try {
    _0x184df6 = _0x1ba7ac.call(_0x550016, "default");
  } catch {
    return undefined;
  }
  if (!Array.isArray(_0x184df6) || _0x184df6.length === 0) {
    return undefined;
  }
  let _0x20146a = [];
  try {
    const _0x13f416 = _0x1ba7ac.call(_0x550016, "system");
    if (Array.isArray(_0x13f416)) {
      _0x20146a = _0x13f416;
    }
  } catch {}
  const _0x397fb3 = new Set(_0x184df6);
  const _0x462b6a = _0x20146a.filter(
    (_0x58c967) => typeof _0x58c967 === "string" && !_0x397fb3.has(_0x58c967),
  );
  if (_0x462b6a.length) {
    return [..._0x184df6, ..._0x462b6a];
  } else {
    return undefined;
  }
}
let strictCtx = null;
export function strictSecureContext() {
  if (!strictCtx) {
    let _0x4feaa0;
    try {
      const _0x245b0d = strictCaList();
      if (_0x245b0d) {
        _0x4feaa0 = tls.createSecureContext({
          ca: _0x245b0d,
        });
      }
      console.log(
        `[ProxyTls] strict CA store: ${_0x245b0d ? "Node default + OS store (" + _0x245b0d.length + " certificates)" : "Node default"}`,
      );
    } catch (_0xac0dec) {
      _0x4feaa0 = undefined;
      console.warn(
        "[ProxyTls] OS CA store not usable, Node default store:",
        _0xac0dec?.message,
      );
    }
    strictCtx = {
      ctx: _0x4feaa0,
    };
  }
  return strictCtx.ctx;
}
export function warmStrictTls() {
  if (strictCtx) {
    return;
  }
  setImmediate(() => {
    try {
      strictSecureContext();
    } catch {}
  });
}
export let mode = "legacy";
function parseProxyTls(_0x53567c) {
  if (_0x53567c === "strict") {
    return "strict";
  } else {
    return "legacy";
  }
}
export function setProxyTlsMode(_0x295011) {
  const _0x5d6f26 = parseProxyTls(_0x295011);
  if (_0x5d6f26 !== mode) {
    console.log(
      "[ProxyTls] mode " + mode + " -> " + _0x5d6f26 + " (new connections)",
    );
  }
  mode = _0x5d6f26;
  if (_0x5d6f26 === "strict") {
    strictSecureContext();
  }
  return _0x5d6f26;
}
