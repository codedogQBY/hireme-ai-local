import { electron } from "./chunk_electron.js";
const FAILURE_PROBE_MIN_GAP_MS = 30000;
export const REPROBE_DIRECT_MS = 300000;
export function failureProbeAllowed(_0x1df28e, _0x40f17e) {
  return _0x40f17e - _0x1df28e >= FAILURE_PROBE_MIN_GAP_MS;
}
export function hostOf(_0x49cb1c) {
  try {
    return new URL(_0x49cb1c).host;
  } catch {
    return _0x49cb1c;
  }
}
export function pathForLog(_0x37275b) {
  return _0x37275b.split(/[?#]/)[0];
}
const APP_VERSION_HEADER = "X-App-Version";
function appVersion() {
  try {
    return String(electron.app.getVersion() || "");
  } catch {
    return "";
  }
}
function hasHeader$1(_0x4d2deb) {
  for (const _0x4acbc of _0x4d2deb) {
    if (_0x4acbc.toLowerCase() === "x-app-version") {
      return true;
    }
  }
  return false;
}
export function withAppVersion(_0x171dda) {
  const _0xcd5a87 = appVersion();
  if (!_0xcd5a87) {
    return _0x171dda;
  }
  const _0xb4964d = {};
  if (Array.isArray(_0x171dda)) {
    for (const _0x13c7af of _0x171dda) {
      if (Array.isArray(_0x13c7af) && _0x13c7af.length >= 2) {
        _0xb4964d[String(_0x13c7af[0])] = String(_0x13c7af[1]);
      }
    }
  } else if (_0x171dda && typeof _0x171dda.forEach === "function") {
    _0x171dda.forEach((_0x13c3f6, _0x189f66) => {
      _0xb4964d[_0x189f66] = _0x13c3f6;
    });
  } else if (_0x171dda && typeof _0x171dda === "object") {
    for (const [_0x15dc37, _0x2a5df1] of Object.entries(_0x171dda)) {
      if (_0x2a5df1 !== undefined) {
        _0xb4964d[_0x15dc37] = _0x2a5df1;
      }
    }
  }
  if (hasHeader$1(Object.keys(_0xb4964d))) {
    return _0x171dda;
  }
  _0xb4964d[APP_VERSION_HEADER] = _0xcd5a87;
  return _0xb4964d;
}
export function appVersionFetch(_0x3bf6fb) {
  return (_0x37f625, _0x5bac89) => {
    const _0xd6e9df =
      _0x5bac89?.headers ??
      (_0x37f625 && typeof _0x37f625 === "object" && !(_0x37f625 instanceof URL)
        ? _0x37f625.headers
        : undefined);
    return _0x3bf6fb(_0x37f625, {
      ..._0x5bac89,
      headers: withAppVersion(_0xd6e9df),
    });
  };
}
export function bearerOf(_0x2bcaa2) {
  for (const [_0x84fa68, _0x52441f] of Object.entries(_0x2bcaa2)) {
    if (
      _0x84fa68.toLowerCase() === "authorization" &&
      typeof _0x52441f === "string" &&
      _0x52441f.startsWith("Bearer ")
    ) {
      return _0x52441f.slice(7).trim() || null;
    }
  }
  return null;
}
