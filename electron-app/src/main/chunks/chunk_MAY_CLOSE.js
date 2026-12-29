import { coverUnits, unitsOf } from "./chunk_FILLER_TURN_TOKENS.js";
import { isLogisticsTurn } from "./chunk_LOGISTICS_MAX_CHARS.js";
import {
  OPENER,
  SUBSTANTIVE_MIN_CHARS,
  UNCOUNTED,
} from "./chunk_ZH_NEUTRAL.js";
import {
  COMPANION,
  FILLER,
  FOLLOW_UP,
  FOLLOW_UP_WITH_ASK,
  NO_ANSWER,
  PRONOUN,
  STRIP,
} from "./chunk_CONNECTOR_TOKENS.js";
import {
  CLAUSE_MARKS,
  SENTENCE_END,
  UNFINISHED_END,
  WHAT_ABOUT,
  endsAsking,
  lastChar,
} from "./chunk_UNFINISHED_END.js";
import { stopsOnConnector } from "./chunk_endsWithToken.js";
const MAY_CLOSE = new Set(["like", "so", "then", "also"]);
function closedByMark(_0x4a4778, _0x11b532) {
  const _0x3452b3 = _0x11b532[_0x11b532.length - 1];
  const _0x5d4da9 = _0x11b532.slice(0, -1);
  if (
    !MAY_CLOSE.has(_0x3452b3) ||
    !_0x5d4da9.length ||
    _0x5d4da9.every((_0x529587) => OPENER.has(_0x529587)) ||
    ["and", "but"].includes(_0x5d4da9[_0x5d4da9.length - 1])
  ) {
    return false;
  }
  const _0x220318 = _0x4a4778.toLowerCase().lastIndexOf(_0x3452b3);
  return (
    SENTENCE_END.some((_0x3fd28c) =>
      _0x4a4778.includes(_0x3fd28c, _0x220318),
    ) &&
    !CLAUSE_MARKS.includes(lastChar(_0x4a4778.slice(0, _0x220318).trimEnd()))
  );
}
export function endsOnConnector(_0x33c08a) {
  if (typeof _0x33c08a !== "string") {
    return false;
  }
  const _0xcee788 = _0x33c08a.trim();
  if (!_0xcee788 || endsAsking(_0xcee788)) {
    return false;
  }
  const _0x4a81ad = unitsOf(_0xcee788);
  return stopsOnConnector(_0x4a81ad) && !closedByMark(_0xcee788, _0x4a81ad);
}
function substantiveLength(_0x1358f6) {
  if (typeof _0x1358f6 !== "string") {
    return 0;
  }
  const _0x37288b = Array.from(
    _0x1358f6.normalize("NFKC").replace(UNCOUNTED, ""),
  ).length;
  const _0x4ccdfe = unitsOf(_0x1358f6);
  let _0x472a71 = 0;
  for (let _0x1eaae0 = 0; _0x1eaae0 < _0x4ccdfe.length;) {
    let _0xfeef2d = null;
    for (const _0x47b971 of STRIP.byFirst.get(_0x4ccdfe[_0x1eaae0]) || []) {
      if (
        _0x1eaae0 + _0x47b971.length > _0x4ccdfe.length ||
        (_0xfeef2d && _0x47b971.length <= _0xfeef2d.length)
      ) {
        continue;
      }
      let _0x1d881e = 1;
      while (
        _0x1d881e < _0x47b971.length &&
        _0x4ccdfe[_0x1eaae0 + _0x1d881e] === _0x47b971[_0x1d881e]
      ) {
        _0x1d881e++;
      }
      if (_0x1d881e === _0x47b971.length) {
        _0xfeef2d = _0x47b971;
      }
    }
    if (_0xfeef2d) {
      for (const _0x1c5543 of _0xfeef2d) {
        _0x472a71 += _0x1c5543.length;
      }
      _0x1eaae0 += _0xfeef2d.length;
    } else {
      _0x1eaae0++;
    }
  }
  return Math.max(0, _0x37288b - _0x472a71);
}
function isFollowUpPhrase(_0x133b71) {
  if (typeof _0x133b71 !== "string") {
    return false;
  }
  const _0x14854f = _0x133b71.trim();
  if (
    !_0x14854f ||
    UNFINISHED_END.includes(_0x14854f[_0x14854f.length - 1]) ||
    UNFINISHED_END.includes(lastChar(_0x14854f))
  ) {
    return false;
  }
  const _0x296e23 = unitsOf(_0x14854f);
  const _0x16d50c = endsAsking(_0x14854f);
  if (!_0x16d50c && stopsOnConnector(_0x296e23)) {
    return false;
  }
  return coverUnits(
    _0x296e23,
    [COMPANION, FILLER, NO_ANSWER],
    _0x16d50c ? FOLLOW_UP_WITH_ASK : FOLLOW_UP,
  );
}
function isNoAnswerTurn(_0x342e71) {
  if (typeof _0x342e71 !== "string") {
    return false;
  }
  return coverUnits(unitsOf(_0x342e71), [NO_ANSWER, FILLER, COMPANION]);
}
function isWhatAboutQuestion(_0x1eb5d5) {
  if (typeof _0x1eb5d5 !== "string") {
    return false;
  }
  const _0x2347a3 = _0x1eb5d5.trim();
  if (!_0x2347a3 || UNFINISHED_END.includes(lastChar(_0x2347a3))) {
    return false;
  }
  const _0x21cd8d = unitsOf(_0x2347a3);
  if (_0x21cd8d.length < 2 || _0x21cd8d[_0x21cd8d.length - 1] !== WHAT_ABOUT) {
    return false;
  }
  const _0x2adec3 = [
    COMPANION,
    FILLER,
    NO_ANSWER,
    STRIP,
    PRONOUN,
    FOLLOW_UP_WITH_ASK,
  ];
  if (
    coverUnits(_0x21cd8d.slice(0, -1), _0x2adec3) ||
    coverUnits(_0x21cd8d, _0x2adec3)
  ) {
    return false;
  }
  return !isLogisticsTurn(_0x2347a3);
}
export function turnShape(_0x30c551) {
  if (isFollowUpPhrase(_0x30c551)) {
    return "followUp";
  }
  if (isNoAnswerTurn(_0x30c551)) {
    return "noContent";
  }
  if (substantiveLength(_0x30c551) >= SUBSTANTIVE_MIN_CHARS) {
    return "question";
  }
  if (isWhatAboutQuestion(_0x30c551)) {
    return "followUp";
  }
  return "noContent";
}
