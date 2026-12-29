const COMPATIBLE_SUFFIX$1 = "/compatible-mode/v1";
export function aiPrimaryHealthUrl(_0xaae181) {
  if (_0xaae181.endsWith(COMPATIBLE_SUFFIX$1)) {
    return _0xaae181.slice(0, -COMPATIBLE_SUFFIX$1.length) + "/health";
  } else {
    return "";
  }
}
