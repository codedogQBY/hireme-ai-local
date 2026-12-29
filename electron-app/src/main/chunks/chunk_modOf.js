export function modOf(_0x496f68, _0x1fe7f7) {
  switch (_0x496f68.toLowerCase()) {
    case "command":
    case "cmd":
    case "commandorcontrol":
    case "cmdorctrl":
      if (_0x1fe7f7) {
        return "meta";
      } else {
        return "ctrl";
      }
    case "control":
    case "ctrl":
      return "ctrl";
    case "alt":
    case "option":
    case "altgr":
      return "alt";
    case "shift":
      return "shift";
    case "super":
    case "meta":
      return "meta";
    default:
      return null;
  }
}
const KEY_MAC = {
  return: "↵",
  enter: "↵",
  backspace: "⌫",
  delete: "⌦",
  escape: "⎋",
  esc: "⎋",
  up: "↑",
  down: "↓",
  left: "←",
  right: "→",
  tab: "⇥",
  space: "Space",
  plus: "+",
  pageup: "PgUp",
  pagedown: "PgDn",
};
const KEY_WIN = {
  return: "Enter",
  enter: "Enter",
  backspace: "Backspace",
  delete: "Del",
  escape: "Esc",
  esc: "Esc",
  up: "↑",
  down: "↓",
  left: "←",
  right: "→",
  tab: "Tab",
  space: "Space",
  plus: "+",
  pageup: "PgUp",
  pagedown: "PgDn",
};
const NUMPAD_SIGN = {
  add: "+",
  sub: "-",
  mult: "*",
  div: "/",
  dec: ".",
};
function numpadLabel(_0x420d67) {
  const _0x1c6cb5 = /^num(\d|add|sub|mult|div|dec)$/i.exec(_0x420d67);
  if (_0x1c6cb5) {
    return "Num " + (NUMPAD_SIGN[_0x1c6cb5[1].toLowerCase()] ?? _0x1c6cb5[1]);
  } else {
    return "";
  }
}
export function keyLabel(_0x47034a, _0x8ae0ae) {
  const _0x3110b9 = (_0x8ae0ae ? KEY_MAC : KEY_WIN)[_0x47034a.toLowerCase()];
  if (_0x3110b9) {
    return _0x3110b9;
  }
  const _0xadd4f9 = numpadLabel(_0x47034a);
  if (_0xadd4f9) {
    return _0xadd4f9;
  }
  if (_0x47034a.length === 1) {
    return _0x47034a.toUpperCase();
  }
  return _0x47034a.charAt(0).toUpperCase() + _0x47034a.slice(1);
}
