import { keyLabel, modOf } from "./chunk_modOf.js";
export const uploadBackoff = (_0x2655e5) =>
  new Promise((_0x226568) => setTimeout(_0x226568, _0x2655e5 * 1000));
export const uploadBodyTimeoutMs = (_0x285df9) =>
  120000 + Math.ceil((_0x285df9 || 0) / 30);
export function labelPlatform(_0x2bb42f) {
  if (_0x2bb42f === "darwin" || _0x2bb42f === "win32") {
    return _0x2bb42f;
  } else {
    return "linux";
  }
}
const MOD_ORDER = ["ctrl", "alt", "shift", "meta"];
const MOD_LABEL = {
  darwin: {
    ctrl: "⌃",
    alt: "⌥",
    shift: "⇧",
    meta: "⌘",
  },
  win32: {
    ctrl: "Ctrl",
    alt: "Alt",
    shift: "Shift",
    meta: "Win",
  },
  linux: {
    ctrl: "Ctrl",
    alt: "Alt",
    shift: "Shift",
    meta: "Super",
  },
};
function acceleratorKeys(_0xad843e, _0x503311) {
  const _0x328726 = _0x503311 === "darwin";
  const _0x245a7e = _0xad843e
    .trim()
    .replace(/\+\+$/, "+Plus")
    .split("+")
    .map((_0x4beed6) => _0x4beed6.trim())
    .filter(Boolean);
  const _0x2a9ce9 = new Set();
  const _0x3da80b = [];
  for (const _0x3b5248 of _0x245a7e) {
    const _0x31db26 = modOf(_0x3b5248, _0x328726);
    if (_0x31db26) {
      _0x2a9ce9.add(_0x31db26);
    } else {
      _0x3da80b.push(keyLabel(_0x3b5248, _0x328726));
    }
  }
  const _0x1b8f1c = MOD_LABEL[_0x503311];
  return [
    ...MOD_ORDER.filter((_0x2be235) => _0x2a9ce9.has(_0x2be235)).map(
      (_0x354d72) => _0x1b8f1c[_0x354d72],
    ),
    ..._0x3da80b,
  ];
}
export function formatAccelerator(_0x930913, _0x2a3982) {
  const _0x7e1e57 = acceleratorKeys(_0x930913, _0x2a3982);
  if (_0x2a3982 === "darwin") {
    return _0x7e1e57.join("");
  } else {
    return _0x7e1e57.join("+");
  }
}
