import {
  readPendingMicUploads,
  writePendingMicUploads,
} from "./chunk_pendingMicUploadsFile.js";
export function upsertPendingMicUpload(_0x18be88) {
  const _0x550487 = readPendingMicUploads().filter(
    (_0x9e0cec) => _0x9e0cec.localSessionId !== _0x18be88.localSessionId,
  );
  _0x550487.push(_0x18be88);
  writePendingMicUploads(_0x550487);
}
export function removePendingMicUpload(_0x5d23bb) {
  const _0x9e6321 = readPendingMicUploads();
  const _0x2352fe = _0x9e6321.filter(
    (_0x5cc495) => _0x5cc495.localSessionId !== _0x5d23bb,
  );
  if (_0x2352fe.length !== _0x9e6321.length) {
    writePendingMicUploads(_0x2352fe);
  }
}
