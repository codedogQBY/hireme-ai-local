import fs from "fs";
export { fs };
function normId(_0x147074) {
  if (_0x147074 == null) {
    return "";
  } else {
    return String(_0x147074).trim();
  }
}
function normalizeAccountLabel(_0x5a3718) {
  const _0x10bd5e =
    _0x5a3718 == null ? "" : String(_0x5a3718).trim().toLowerCase();
  if (_0x10bd5e === "user") {
    return "";
  } else {
    return _0x10bd5e;
  }
}
function isProvingAccountLabel(_0x154793) {
  const _0x5bda90 = normalizeAccountLabel(_0x154793);
  return (
    /^[^\s@*]+@[^\s@*]+\.[^\s@*]+$/.test(_0x5bda90) &&
    !_0x5bda90.endsWith("@phone.local")
  );
}
export function decideAccountClaim(_0xd6e13b) {
  const _0x449298 = normId(_0xd6e13b.uid);
  if (!_0x449298) {
    return "clear";
  }
  const _0x12a81f = normId(_0xd6e13b.owner);
  const _0x3a5273 = normalizeAccountLabel(_0xd6e13b.legacyLabel);
  if (_0x12a81f) {
    const _0x45d0fa = normalizeAccountLabel(_0xd6e13b.ownerLabel);
    const _0xe10c4b = _0x3a5273 !== _0x45d0fa;
    if (_0x12a81f === _0x449298 && !_0xe10c4b) {
      return "keep";
    }
    if (_0x12a81f !== _0x449298 && (!_0xe10c4b || !_0x45d0fa)) {
      return "clear";
    }
  }
  const _0x179321 = normId(_0xd6e13b.formerOwner);
  if (_0x179321 && _0x179321 !== _0x449298 && _0x179321 !== _0x12a81f) {
    return "clear";
  }
  if (_0x3a5273 && _0x3a5273 !== normalizeAccountLabel(_0xd6e13b.label)) {
    return "clear";
  }
  if (isProvingAccountLabel(_0x3a5273)) {
    return "migrate";
  }
  if (!_0x12a81f && normId(_0xd6e13b.legacyLogin) === _0x449298) {
    return "migrate";
  }
  return "clear";
}
export function claimRemoves(_0x4fc401, _0x1a579f) {
  if (_0x4fc401 === "clear") {
    return true;
  }
  if (_0x4fc401 === "migrate") {
    return _0x1a579f !== "local";
  }
  return false;
}
export const OWNER_FILE = "account-owner.json";
export const LEGACY_SOLVE_SHOTS_OWNER = "solve-shots-owner";
export const resets = [];
export function onAccountChange(_0x4037f6) {
  resets.push(_0x4037f6);
}
export const UNREADABLE = Symbol("unreadable");
