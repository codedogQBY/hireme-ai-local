import { electron } from "./chunk_electron.js";
const version = "17.2.4";
export const require$$4 = {
  version,
};
export function startLocalCrashReporter() {
  try {
    electron.crashReporter.start({
      uploadToServer: false,
    });
  } catch (_0x1f42c3) {
    console.warn("[Lifecycle] crashReporter.start failed:", _0x1f42c3.message);
  }
}
export const gotTheLock = electron.app.requestSingleInstanceLock();
