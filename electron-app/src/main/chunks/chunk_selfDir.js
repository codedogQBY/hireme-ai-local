import { fs } from "./chunk_fs.js";
import { sameDirBy, winDirname } from "./chunk_isAbsoluteWinPath.js";
export const selfDir = () => winDirname(process.execPath);
function dirIdentity(_0x1cfa1e) {
  try {
    const _0x4724af = fs.statSync(_0x1cfa1e, {
      bigint: true,
    });
    const _0x5b8918 = String(_0x4724af.ino);
    if (_0x4724af.isDirectory() && _0x5b8918 !== "0") {
      return String(_0x4724af.dev) + ":" + _0x5b8918;
    } else {
      return null;
    }
  } catch {
    return null;
  }
}
export const sameDir = sameDirBy(dirIdentity);
