import { otherLabel } from "./chunk_otherLabel.js";
const ROUTES = {
  answer: {
    show: "transcript",
    detector: true,
    windows: "plain",
    echo: true,
    candidate: false,
    note: "interviewer",
    noteCounts: true,
    followUp: "plain",
    interruptSpec: true,
    noticeCheck: false,
  },
  self: {
    show: "self",
    detector: false,
    windows: null,
    echo: false,
    candidate: true,
    note: "me",
    noteCounts: true,
    followUp: null,
    interruptSpec: true,
    noticeCheck: false,
  },
  context: {
    show: "transcript",
    detector: false,
    windows: "labelled",
    echo: true,
    candidate: false,
    note: "other",
    noteCounts: false,
    followUp: "labelled",
    interruptSpec: false,
    noticeCheck: true,
  },
};
const SELF_LEAK = {
  show: "self",
  detector: false,
  windows: "labelled",
  echo: false,
  candidate: false,
  note: "other",
  noteCounts: false,
  followUp: "labelled",
  interruptSpec: true,
  noticeCheck: true,
};
export function routeFinal(_0x2c020c, _0x296721 = false) {
  if (_0x296721 && _0x2c020c === "self") {
    return SELF_LEAK;
  } else {
    return ROUTES[_0x2c020c];
  }
}
export function windowLines(_0x1cd872, _0x5b7abe, _0x2252fc) {
  if (!_0x1cd872.some((_0x5db398) => _0x5db398.other)) {
    return _0x1cd872;
  }
  let _0xd5022e = -Infinity;
  for (const _0x4c066a of _0x1cd872) {
    if (!_0x4c066a.other && _0x4c066a.time > _0xd5022e) {
      _0xd5022e = _0x4c066a.time;
    }
  }
  const _0xdb7d07 = new Set();
  let _0x348087 = 0;
  let _0x4c451e = 0;
  for (let _0x562af2 = _0x1cd872.length - 1; _0x562af2 >= 0; _0x562af2--) {
    const _0x3f3ddb = _0x1cd872[_0x562af2];
    if (!_0x3f3ddb.other) {
      continue;
    }
    if (_0xd5022e > -Infinity && _0x3f3ddb.time > _0xd5022e) {
      continue;
    }
    if (
      _0x348087 >= _0x5b7abe ||
      _0x4c451e + _0x3f3ddb.text.length > _0x2252fc
    ) {
      break;
    }
    _0x348087++;
    _0x4c451e += _0x3f3ddb.text.length;
    _0xdb7d07.add(_0x3f3ddb);
  }
  return _0x1cd872.filter(
    (_0x4f5cc4) => !_0x4f5cc4.other || _0xdb7d07.has(_0x4f5cc4),
  );
}
export function joinLabelled(_0x1aa5da, _0x264be2) {
  const _0x8e1ac1 = otherLabel(_0x264be2);
  return _0x1aa5da
    .map((_0x1a90d8) => {
      if (_0x1a90d8.other) {
        return _0x8e1ac1 + _0x1a90d8.text;
      }
      return _0x1a90d8.text;
    })
    .filter(Boolean)
    .join(" ")
    .trim();
}
