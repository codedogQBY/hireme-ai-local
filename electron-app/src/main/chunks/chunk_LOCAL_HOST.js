import { EDGE, URL_IN_TEXT, fold } from "./chunk_WRAP.js";
const LOCAL_HOST =
  /^(?:localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|\[::1\])/i;
const ENDPOINT =
  /\/(?:chat\/completions|completions|responses|embeddings|models)$/i;
export function normalizeCustomApiUrl(_0x280c41) {
  const _0x535d5a = fold(_0x280c41);
  if (!_0x535d5a) {
    return {
      ok: false,
      error: "empty",
    };
  }
  const _0x1ce10d = new Set();
  let _0x2f50fe;
  const _0x27fd44 = _0x535d5a.match(URL_IN_TEXT);
  if (_0x27fd44) {
    _0x2f50fe = _0x27fd44[0];
    if (_0x2f50fe !== _0x535d5a) {
      _0x1ce10d.add("extracted");
    }
  } else {
    const _0xac2cc9 = _0x535d5a.replace(EDGE, "");
    if (!_0xac2cc9 || /\s/.test(_0xac2cc9)) {
      return {
        ok: false,
        error: "invalid",
      };
    }
    if (/^[a-z][a-z\d+.-]*:\/\//i.test(_0xac2cc9)) {
      return {
        ok: false,
        error: "scheme",
      };
    }
    if (_0xac2cc9 !== _0x535d5a) {
      _0x1ce10d.add("extracted");
    }
    const _0x16a34e = _0xac2cc9.replace(/^\/\//, "");
    _0x2f50fe =
      (LOCAL_HOST.test(_0x16a34e) ? "http://" : "https://") + _0x16a34e;
    _0x1ce10d.add("scheme");
  }
  _0x2f50fe = _0x2f50fe.replace(/[.:!?]+$/, "");
  let _0x2b5f97;
  try {
    _0x2b5f97 = new URL(_0x2f50fe);
  } catch {
    return {
      ok: false,
      error: "invalid",
    };
  }
  if (_0x2b5f97.protocol !== "http:" && _0x2b5f97.protocol !== "https:") {
    return {
      ok: false,
      error: "scheme",
    };
  }
  if (!_0x2b5f97.hostname) {
    return {
      ok: false,
      error: "invalid",
    };
  }
  if (_0x2b5f97.search || _0x2b5f97.hash) {
    _0x1ce10d.add("query");
  }
  let _0x1a4dbd = _0x2b5f97.pathname.replace(/\/+$/, "");
  if (ENDPOINT.test(_0x1a4dbd)) {
    _0x1a4dbd = _0x1a4dbd.replace(ENDPOINT, "").replace(/\/+$/, "");
    _0x1ce10d.add("endpoint");
  }
  return {
    ok: true,
    url: _0x2b5f97.protocol + "//" + _0x2b5f97.host + _0x1a4dbd,
    fixes: [..._0x1ce10d],
  };
}
export function normalizeCustomApiKey(_0xca1d26) {
  return fold(_0xca1d26)
    .replace(EDGE, "")
    .replace(/^Bearer\s+/i, "")
    .replace(/\s+/g, "");
}
export function normalizeCustomApiModel(_0x54b4af) {
  return fold(_0x54b4af).replace(EDGE, "");
}
