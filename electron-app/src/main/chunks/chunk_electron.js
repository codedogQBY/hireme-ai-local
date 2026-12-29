import electron from "electron";
import path from "path";
export { electron };
export { path };
export const userDataDir = electron.app.getPath("userData");
export function answerCharsOf(_0x14f64b) {
  if (!_0x14f64b || typeof _0x14f64b !== "object" || Array.isArray(_0x14f64b)) {
    return null;
  }
  return _0x14f64b.answerChars === true;
}
export const storePath = path.join(
  electron.app.getPath("userData"),
  "auth.json",
);
export function userIdFromToken(_0x223c6f) {
  try {
    if (!_0x223c6f) {
      return "";
    }
    const _0x2d5f90 = _0x223c6f.split(".");
    if (_0x2d5f90.length < 2) {
      return "";
    }
    const _0x14f9d9 = Buffer.from(
      _0x2d5f90[1].replace(/-/g, "+").replace(/_/g, "/"),
      "base64",
    ).toString("utf-8");
    const _0x150a71 = JSON.parse(_0x14f9d9).userId;
    if (_0x150a71 == null) {
      return "";
    } else {
      return String(_0x150a71);
    }
  } catch {
    return "";
  }
}
export const proxyTlsModePath = path.join(
  electron.app.getPath("userData"),
  "proxy-tls-mode.json",
);
export const overlayPrefsPath = path.join(
  electron.app.getPath("userData"),
  "overlay-prefs.json",
);
export const clickThroughPrefsPath = path.join(
  electron.app.getPath("userData"),
  "clickthrough-prefs.json",
);
export const antiSwitchPrefsPath = path.join(
  electron.app.getPath("userData"),
  "antiswitch-prefs.json",
);
export const saveRecordingPrefsPath = path.join(
  electron.app.getPath("userData"),
  "save-recording-prefs.json",
);
export const customApiPermitPath = path.join(
  electron.app.getPath("userData"),
  "customapi-permit.json",
);
