import { parseVersion } from "./chunk_stripZeros.js";
export function withDismissed(_0x55a9f3, _0x2d58a1) {
  return {
    v: 1,
    dismissed: [
      ..._0x55a9f3.filter((_0x4f5196) => _0x4f5196 !== _0x2d58a1),
      _0x2d58a1,
    ].slice(-20),
  };
}
const safeVersion = (_0x526543) => {
  if (
    typeof _0x526543 === "string" &&
    _0x526543.trim().length <= 32 &&
    parseVersion(_0x526543)
  ) {
    return _0x526543.trim();
  }
  return "";
};
export function dupTelemetry(_0x116059, _0x31ee10, _0x15366d) {
  return {
    action: _0x15366d,
    kind: _0x116059.kind,
    other: safeVersion(_0x116059.install.version),
    self: safeVersion(_0x31ee10),
    otherScope: _0x116059.install.scope,
    selfScope: _0x116059.selfScope,
    others: _0x116059.others,
  };
}
export const QUIT_AFTER_UNINSTALLER_MS = 1500;
