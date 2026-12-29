import { endsOnConnector } from "./chunk_MAY_CLOSE.js";
const SPECULATE_ALL_MIN_CHARS = 12;
const TERMINAL_MARKS = "？?。.！!";
export function speculationQualifies(_0xd2b3c3, _0x545585) {
  if (_0x545585 !== "punct" && _0x545585 !== "all") {
    return false;
  }
  const _0x42de13 = typeof _0xd2b3c3 === "string" ? _0xd2b3c3.trim() : "";
  if (!_0x42de13 || endsOnConnector(_0x42de13)) {
    return false;
  }
  if (TERMINAL_MARKS.includes(_0x42de13[_0x42de13.length - 1])) {
    return true;
  }
  if (_0x545585 !== "all") {
    return false;
  }
  if (new RegExp("\\p{P}$", "u").test(_0x42de13)) {
    return false;
  }
  return _0x42de13.length >= SPECULATE_ALL_MIN_CHARS;
}
