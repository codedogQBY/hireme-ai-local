import { electron, path } from "./chunk_electron.js";
import { fs } from "./chunk_fs.js";
import { ReplayUploadOrder } from "./chunk_ReplayUploadOrder.js";
function pendingMicUploadsFile() {
  return path.join(
    electron.app.getPath("userData"),
    "pending-mic-uploads.json",
  );
}
export function readPendingMicUploads() {
  try {
    const _0x2649c3 = pendingMicUploadsFile();
    if (!fs.existsSync(_0x2649c3)) {
      return [];
    }
    const _0x21e8c5 = JSON.parse(fs.readFileSync(_0x2649c3, "utf-8"));
    if (Array.isArray(_0x21e8c5)) {
      return _0x21e8c5.filter(
        (_0x4f3e0d) =>
          _0x4f3e0d &&
          typeof _0x4f3e0d.localSessionId === "string" &&
          _0x4f3e0d.serverSessionId,
      );
    } else {
      return [];
    }
  } catch {
    return [];
  }
}
export function writePendingMicUploads(_0x46f6b4) {
  try {
    fs.writeFileSync(pendingMicUploadsFile(), JSON.stringify(_0x46f6b4));
  } catch (_0x2bbdae) {
    console.warn(
      "[Session] Failed to write pending mic uploads:",
      _0x2bbdae.message,
    );
  }
}
export const replayUploadOrder = new ReplayUploadOrder();
