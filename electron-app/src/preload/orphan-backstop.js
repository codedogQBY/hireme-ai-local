"use strict";

function shouldExitOrphan(_0x5ca85f, _0x5ce4bf, _0x114f32) {
  if (!Number.isInteger(_0x5ca85f) || _0x5ca85f <= 1) {
    return false;
  }
  return _0x5ce4bf !== _0x5ca85f || !_0x114f32;
}
function isPidAlive(_0x3db409, _0x56016e) {
  try {
    _0x56016e(_0x3db409, 0);
    return true;
  } catch (_0x54f230) {
    return _0x54f230?.code !== "ESRCH";
  }
}
function startOrphanBackstop() {
  const _0x39a59d = process.ppid;
  if (_0x39a59d > 1) {
    setInterval(() => {
      if (!shouldExitOrphan(_0x39a59d, process.ppid, isPidAlive(_0x39a59d, (_0x4a77ab, _0x37de7c) => process.kill(_0x4a77ab, _0x37de7c)))) {
        return;
      }
      try {
        process.kill(process.pid, "SIGKILL");
      } catch {}
    }, 3000);
  }
}
exports.startOrphanBackstop = startOrphanBackstop;