import { endsOnConnector } from "./chunk_MAY_CLOSE.js";
const TURN_END_MARKS = "？?。.！!";
const TURN_CLOSERS = "”’\"'）)」』】]";
const isOpen = (_0x441716) =>
  "，,、：:".includes(_0x441716[_0x441716.length - 1]) ||
  endsOnConnector(_0x441716);
export function localTurnVerdict(_0x12bb7e, _0x1ac4e9 = false) {
  const _0x5eb0ec = typeof _0x12bb7e === "string" ? _0x12bb7e.trim() : "";
  if (!_0x5eb0ec || isOpen(_0x5eb0ec)) {
    return "INCOMPLETE";
  }
  if (_0x1ac4e9) {
    return "NEW";
  }
  let _0x3e0c64 = _0x5eb0ec.length - 1;
  while (_0x3e0c64 >= 0 && TURN_CLOSERS.includes(_0x5eb0ec[_0x3e0c64])) {
    _0x3e0c64--;
  }
  if (_0x3e0c64 >= 0 && TURN_END_MARKS.includes(_0x5eb0ec[_0x3e0c64])) {
    return "NEW";
  } else {
    return "INCOMPLETE";
  }
}
