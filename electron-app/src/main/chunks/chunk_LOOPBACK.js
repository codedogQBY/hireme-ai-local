const LOOPBACK = new Set(["127.0.0.1", "localhost", "[::1]"]);
export function allowedModelUrl(_0xc509b7) {
  if (typeof _0xc509b7 !== "string" || _0xc509b7.length > 512) {
    return false;
  }
  try {
    const _0x3b8739 = new URL(_0xc509b7);
    return (
      _0x3b8739.protocol === "https:" ||
      (_0x3b8739.protocol === "http:" && LOOPBACK.has(_0x3b8739.hostname))
    );
  } catch {
    return false;
  }
}
export function gateOff() {
  return {
    mode: "off",
    modelUrls: [],
    correctUrls: [],
  };
}
export const ASR_TOKEN_FETCH_TIMEOUT_MS = 8000;
export function echoSimilar(_0x24e78c, _0x8c178) {
  const _0x2c23ad = (_0x3da628) =>
    _0x3da628.replace(/[\s\p{P}]/gu, "").toLowerCase();
  const _0x3a1fcb = _0x2c23ad(_0x24e78c);
  const _0x3fccad = _0x2c23ad(_0x8c178);
  if (_0x3a1fcb.length < 5 || _0x3fccad.length < 5) {
    return false;
  }
  if (_0x3a1fcb.includes(_0x3fccad) || _0x3fccad.includes(_0x3a1fcb)) {
    return true;
  }
  const _0x18b71e = (_0x5b8243) => {
    const _0x483875 = [];
    const _0x1a458c = (_0x265796) => /^[a-z0-9']+$/.test(_0x265796);
    const _0x494e53 =
      _0x5b8243.toLowerCase().match(/[a-z0-9']+|[^\sa-z0-9\p{P}]+/gu) || [];
    let _0x54e1d0 = 0;
    while (_0x54e1d0 < _0x494e53.length) {
      if (_0x1a458c(_0x494e53[_0x54e1d0])) {
        let _0x5a472b = _0x54e1d0;
        while (
          _0x5a472b + 1 < _0x494e53.length &&
          _0x1a458c(_0x494e53[_0x5a472b + 1])
        ) {
          _0x5a472b++;
        }
        if (_0x5a472b === _0x54e1d0) {
          _0x483875.push(_0x494e53[_0x54e1d0]);
        } else {
          for (let _0x4109e1 = _0x54e1d0; _0x4109e1 < _0x5a472b; _0x4109e1++) {
            _0x483875.push(
              _0x494e53[_0x4109e1] + " " + _0x494e53[_0x4109e1 + 1],
            );
          }
        }
        _0x54e1d0 = _0x5a472b + 1;
      } else {
        const _0x2bd0e7 = Array.from(_0x494e53[_0x54e1d0]);
        if (_0x2bd0e7.length === 1) {
          _0x483875.push(_0x2bd0e7[0]);
        }
        for (let _0x140365 = 0; _0x140365 + 1 < _0x2bd0e7.length; _0x140365++) {
          _0x483875.push(_0x2bd0e7[_0x140365] + _0x2bd0e7[_0x140365 + 1]);
        }
        _0x54e1d0++;
      }
    }
    return _0x483875;
  };
  const _0x166661 = _0x18b71e(_0x24e78c);
  const _0x15f83f = _0x18b71e(_0x8c178);
  const _0x67cf35 = Math.min(_0x166661.length, _0x15f83f.length);
  if (_0x67cf35 < 3) {
    return false;
  }
  const _0x46fc04 = new Map();
  for (const _0x296023 of _0x166661) {
    _0x46fc04.set(_0x296023, (_0x46fc04.get(_0x296023) || 0) + 1);
  }
  let _0xf6dc4d = 0;
  for (const _0x16452b of _0x15f83f) {
    const _0x3dd66b = _0x46fc04.get(_0x16452b) || 0;
    if (_0x3dd66b > 0) {
      _0xf6dc4d++;
      _0x46fc04.set(_0x16452b, _0x3dd66b - 1);
    }
  }
  return _0xf6dc4d / _0x67cf35 >= 0.55;
}
export const HOST_JS = {
  acquire: (_0x54aeca) =>
    "window.__hmHost ? window.__hmHost.acquire({ source: " +
    JSON.stringify(_0x54aeca) +
    " }) : null",
  open: (_0x290ea0) =>
    "window.__hmHost ? window.__hmHost.open(" +
    _0x290ea0 +
    ') : "fail:no-host-page"',
  openMic: (_0x118378) =>
    "window.__hmHost ? window.__hmHost.openMic(" +
    _0x118378 +
    ') : "fail:no-host-page"',
  closeMic: "window.__hmHost && window.__hmHost.closeMic()",
  stop: "window.__hmHost && window.__hmHost.stop()",
  release: "window.__hmHost && window.__hmHost.release()",
};
export const FORCE_SAVE_TIMEOUT_MS = 10000;
