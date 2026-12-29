import { electron, path } from "./chunk_electron.js";
import { fs } from "./chunk_fs.js";
const SOLVE_SHOTS_DIR = path.join(
  electron.app.getPath("userData"),
  "solve-shots",
);
const SOLVE_SHOTS_MAX_FILES = 400;
function pruneSolveShots() {
  try {
    const _0x52cf47 = fs
      .readdirSync(SOLVE_SHOTS_DIR)
      .filter((_0x17c521) => _0x17c521.endsWith(".jpg"));
    if (_0x52cf47.length <= SOLVE_SHOTS_MAX_FILES) {
      return;
    }
    const _0x43dcb2 = _0x52cf47
      .map((_0x511427) => ({
        f: _0x511427,
        m: fs.statSync(path.join(SOLVE_SHOTS_DIR, _0x511427)).mtimeMs,
      }))
      .sort((_0x316ff9, _0x38c3ae) => _0x316ff9.m - _0x38c3ae.m);
    for (const { f: _0x24fc8f } of _0x43dcb2.slice(
      0,
      _0x52cf47.length - SOLVE_SHOTS_MAX_FILES,
    )) {
      try {
        fs.unlinkSync(path.join(SOLVE_SHOTS_DIR, _0x24fc8f));
      } catch {}
    }
  } catch {}
}
export function saveSolveScreenshot(_0x3b226d, _0x38dafb, _0x225a53) {
  try {
    if (!_0x225a53 || _0x225a53.length < 100) {
      return;
    }
    if (!fs.existsSync(SOLVE_SHOTS_DIR)) {
      fs.mkdirSync(SOLVE_SHOTS_DIR, {
        recursive: true,
      });
    }
    let _0x2b6844 = electron.nativeImage.createFromBuffer(
      Buffer.from(_0x225a53, "base64"),
    );
    if (_0x2b6844.isEmpty()) {
      return;
    }
    if (_0x2b6844.getSize().width > 1280) {
      _0x2b6844 = _0x2b6844.resize({
        width: 1280,
      });
    }
    fs.writeFileSync(
      path.join(SOLVE_SHOTS_DIR, _0x3b226d + "-" + _0x38dafb + ".jpg"),
      _0x2b6844.toJPEG(60),
    );
    pruneSolveShots();
  } catch {}
}
export function deleteSolveShots(_0x52e4e6) {
  try {
    if (!fs.existsSync(SOLVE_SHOTS_DIR)) {
      return;
    }
    const _0x4b9324 = _0x52e4e6 != null ? _0x52e4e6 + "-" : "";
    for (const _0x1ebd25 of fs.readdirSync(SOLVE_SHOTS_DIR)) {
      if (_0x1ebd25.endsWith(".jpg") && _0x1ebd25.startsWith(_0x4b9324)) {
        try {
          fs.unlinkSync(path.join(SOLVE_SHOTS_DIR, _0x1ebd25));
        } catch {}
      }
    }
  } catch {}
}
export function getSolveScreenshotDataUrl(_0x24ada0, _0x3536d8) {
  try {
    const _0x4c3fc7 = path.join(
      SOLVE_SHOTS_DIR,
      _0x24ada0 + "-" + _0x3536d8 + ".jpg",
    );
    if (!fs.existsSync(_0x4c3fc7)) {
      return null;
    }
    return (
      "data:image/jpeg;base64," + fs.readFileSync(_0x4c3fc7).toString("base64")
    );
  } catch {
    return null;
  }
}
export function listSolveScreenshotTimestamps(_0x1e2177) {
  try {
    if (!fs.existsSync(SOLVE_SHOTS_DIR)) {
      return [];
    }
    const _0x170ad5 = _0x1e2177 + "-";
    return fs
      .readdirSync(SOLVE_SHOTS_DIR)
      .filter(
        (_0x14ccfa) =>
          _0x14ccfa.startsWith(_0x170ad5) && _0x14ccfa.endsWith(".jpg"),
      )
      .map((_0x4bedd5) => parseInt(_0x4bedd5.slice(_0x170ad5.length, -4), 10))
      .filter((_0x55dfe3) => Number.isFinite(_0x55dfe3));
  } catch {
    return [];
  }
}
