export function otherLabel(_0x2b8796) {
  if (_0x2b8796 === "en") {
    return "Others: ";
  } else {
    return "其他人：";
  }
}
const REPEATING = new Set([
  "scrollUp",
  "scrollDown",
  "moveUp",
  "moveDown",
  "moveLeft",
  "moveRight",
  "notesTabPrev",
  "notesTabNext",
]);
const HELD_DELAY_MS = 600;
const HELD_REPEAT_MS = 150;
export function onePress(_0x493905, _0x285512, _0x5810d1 = Date.now) {
  if (REPEATING.has(_0x493905)) {
    return _0x285512;
  }
  let _0x3aa7ff = -Infinity;
  let _0x36f3b2 = -Infinity;
  return () => {
    const _0x3cdcf1 = _0x5810d1();
    const _0x5d411b =
      (_0x3cdcf1 - _0x36f3b2 >= 0 && _0x3cdcf1 - _0x36f3b2 < HELD_REPEAT_MS) ||
      (_0x3cdcf1 - _0x3aa7ff >= 0 && _0x3cdcf1 - _0x3aa7ff < HELD_DELAY_MS);
    _0x36f3b2 = _0x3cdcf1;
    if (_0x5d411b) {
      return;
    }
    _0x3aa7ff = _0x3cdcf1;
    _0x285512();
  };
}
export function normalizeAcceleratorFor(_0x339ebd, _0x6e1422) {
  if (!_0x339ebd) {
    return _0x339ebd;
  }
  if (_0x6e1422) {
    return _0x339ebd.replace(/\b(Control|Super|Meta)\b/g, "Command");
  } else {
    return _0x339ebd.replace(/\b(Command|Cmd|Super|Meta)\b/g, "Control");
  }
}
export function userBindingsFirst(_0xc39b98, _0xc0c824) {
  const _0x18ac5d = (_0x5cfbb7) =>
    !!_0x5cfbb7.key && _0x5cfbb7.key !== (_0xc0c824[_0x5cfbb7.id] ?? "");
  return [
    ..._0xc39b98.filter(_0x18ac5d),
    ..._0xc39b98.filter((_0x22676c) => !_0x18ac5d(_0x22676c)),
  ];
}
