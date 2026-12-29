import { isNewerVersion } from "./chunk_DIGITS_RE.js";
function isPartialRollout(_0x26cdbd) {
  if (_0x26cdbd == null) {
    return false;
  }
  const _0x2f3dea = parseInt(String(_0x26cdbd), 10);
  return Number.isFinite(_0x2f3dea) && _0x2f3dea < 100;
}
export function manualUpdateVerdict(_0x4c8b71, _0x9d1ac) {
  const _0x2e6143 = _0x4c8b71?.updateInfo?.version;
  const _0x4345bd =
    typeof _0x2e6143 === "string" && _0x2e6143 ? _0x2e6143 : _0x9d1ac;
  if (!isNewerVersion(_0x4345bd, _0x9d1ac)) {
    return {
      state: "current",
      latest: _0x4345bd,
    };
  }
  if (_0x4c8b71?.isUpdateAvailable === true) {
    return {
      state: "downloading",
      latest: _0x4345bd,
    };
  }
  return {
    state: isPartialRollout(_0x4c8b71?.updateInfo?.stagingPercentage)
      ? "staged"
      : "current",
    latest: _0x4345bd,
  };
}
