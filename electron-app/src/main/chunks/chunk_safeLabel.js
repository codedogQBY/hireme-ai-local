export function safeLabel(_0x12928a) {
  if (typeof _0x12928a !== "string") {
    return "";
  }
  if (/[/\\]|:\/\/|@/.test(_0x12928a)) {
    return "";
  }
  return _0x12928a.replace(/[^A-Za-z0-9 ._:()-]/g, "").slice(0, 64);
}
export function childGoneSlot(_0x25c9e4, _0x4c2e95) {
  const _0x406271 = safeLabel(_0x25c9e4) || "unknown";
  if (_0x406271 === "Utility") {
    return "child:Utility:" + (safeLabel(_0x4c2e95) || "unknown");
  } else {
    return "child:" + _0x406271;
  }
}
export function secondsSince(_0x1a2def, _0x254a2a) {
  if (
    !Number.isFinite(_0x1a2def) ||
    _0x1a2def <= 0 ||
    !Number.isFinite(_0x254a2a)
  ) {
    return -1;
  }
  return Math.max(0, Math.round((_0x254a2a - _0x1a2def) / 1000));
}
export function roleOrOther(_0x382560, _0x1dd1d0) {
  try {
    return _0x382560(_0x1dd1d0);
  } catch {
    return "other";
  }
}
