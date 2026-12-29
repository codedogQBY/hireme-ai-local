import { electron } from "./chunk_electron.js";
export const SYSTEM_AUDIO_SETTINGS_URL =
  "x-apple.systempreferences:com.apple.preference.security?Privacy_SystemAudioRecording";
const electronScreenDeps = {
  status: () => electron.systemPreferences.getMediaAccessStatus("screen"),
  request: () =>
    electron.desktopCapturer.getSources({
      types: ["screen"],
      thumbnailSize: {
        width: 0,
        height: 0,
      },
    }),
};
const REQUEST_WAIT_MS = 3000;
export async function ensureScreenCapture(_0x1b3fd4 = electronScreenDeps) {
  const _0x2f960c = () => {
    try {
      return String(_0x1b3fd4.status() || "") || null;
    } catch {
      return null;
    }
  };
  const _0x58fa21 = _0x2f960c();
  if (_0x58fa21 === null) {
    return {
      granted: true,
      status: "unknown",
      asked: false,
    };
  }
  if (_0x58fa21 === "granted") {
    return {
      granted: true,
      status: "granted",
      asked: false,
    };
  }
  let _0x5be761;
  try {
    await Promise.race([
      _0x1b3fd4.request(),
      new Promise((_0x4e77d1) => {
        _0x5be761 = setTimeout(_0x4e77d1, REQUEST_WAIT_MS);
      }),
    ]);
  } catch {
  } finally {
    if (_0x5be761) {
      clearTimeout(_0x5be761);
    }
  }
  const _0x520cb6 = _0x2f960c();
  if (_0x520cb6 === null) {
    return {
      granted: true,
      status: "unknown",
      asked: true,
    };
  }
  return {
    granted: _0x520cb6 === "granted",
    status: _0x520cb6,
    asked: true,
  };
}
