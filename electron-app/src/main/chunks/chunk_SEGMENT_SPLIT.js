import { FILLER_BY_FIRST, FILLER_SEPARATOR } from "./chunk_MIN_ANSWER_UNITS.js";
const SEGMENT_SPLIT =
  /[，。！？、；：…,.!?;:~～"“”「」『』()（）[\]【】<>《》/\\|]+/;
const ZH_INTERJECTIONS = /[嗯呃唔啊哦噢喔欸诶哎]/g;
const EN_INTERJECTIONS = /\b(?:uh|uhm|umm|um|hmm|hm|mm|mhm|erm|er|ah|oh)\b/gi;
const NOT_COUNTED = /[\s'`_\-—–·*#@&^%$+=]/g;
const WIDE_CHAR =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
function isFillerSegment(_0x38be14) {
  const _0x4db739 = _0x38be14.toLowerCase();
  const _0x42d40a = new Uint8Array(_0x4db739.length + 1);
  let _0x370f95 = 0;
  const _0x563780 = (_0x154d33) => {
    _0x42d40a[_0x154d33] = 1;
    if (_0x154d33 > _0x370f95) {
      _0x370f95 = _0x154d33;
    }
  };
  _0x563780(0);
  for (
    let _0x21000f = 0;
    _0x21000f < _0x4db739.length && _0x21000f <= _0x370f95;
    _0x21000f++
  ) {
    if (!_0x42d40a[_0x21000f]) {
      continue;
    }
    if (FILLER_SEPARATOR.test(_0x4db739[_0x21000f])) {
      _0x563780(_0x21000f + 1);
    }
    for (const _0x56d034 of FILLER_BY_FIRST.get(_0x4db739[_0x21000f]) || []) {
      if (_0x4db739.startsWith(_0x56d034, _0x21000f)) {
        _0x563780(_0x21000f + _0x56d034.length);
      }
    }
  }
  return _0x42d40a[_0x4db739.length] === 1;
}
export function meaningfulChars(_0x2f166f) {
  let _0x5cd021 = 0;
  for (const _0x4eaf66 of String(_0x2f166f || "")
    .replace(/[‘’`]/g, "'")
    .split(SEGMENT_SPLIT)) {
    const _0x1b8847 = _0x4eaf66.trim().replace(/\s+/g, " ");
    if (!_0x1b8847 || isFillerSegment(_0x1b8847)) {
      continue;
    }
    for (const _0x194ce9 of _0x1b8847
      .replace(ZH_INTERJECTIONS, "")
      .replace(EN_INTERJECTIONS, "")
      .replace(NOT_COUNTED, "")) {
      _0x5cd021 += WIDE_CHAR.test(_0x194ce9) ? 2 : 1;
    }
  }
  return _0x5cd021;
}
export function speechKey(_0x587a31) {
  return String(_0x587a31 || "")
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .split(SEGMENT_SPLIT)
    .join("")
    .replace(NOT_COUNTED, "");
}
