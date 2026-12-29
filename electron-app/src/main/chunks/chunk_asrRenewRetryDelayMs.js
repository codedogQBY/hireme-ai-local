export function asrRenewRetryDelayMs(_0x24eb04) {
  return Math.min(30000, 2 ** (Math.max(1, _0x24eb04) - 1) * 2000);
}
const TARGET_LANG_MIN_RATIO = 0.85;
const LETTER = new RegExp("\\p{L}", "u");
const HAN = new RegExp("\\p{Script=Han}", "u");
const GREEK = new RegExp("\\p{Script=Greek}", "u");
export function isTargetLang(_0x24b11f) {
  if (typeof _0x24b11f !== "string" || !_0x24b11f) {
    return true;
  }
  let _0x2f6d75 = 0;
  let _0x23f469 = 0;
  for (const _0x34df2b of _0x24b11f.normalize("NFKC")) {
    if (!LETTER.test(_0x34df2b) || GREEK.test(_0x34df2b)) {
      continue;
    }
    _0x2f6d75++;
    if (
      (_0x34df2b >= "a" && _0x34df2b <= "z") ||
      (_0x34df2b >= "A" && _0x34df2b <= "Z") ||
      HAN.test(_0x34df2b)
    ) {
      _0x23f469++;
    }
  }
  return _0x2f6d75 === 0 || _0x23f469 / _0x2f6d75 >= TARGET_LANG_MIN_RATIO;
}
