export const CUSTOM_CHARS_STEP = 10;
const MAX_TOKENS = {
  short: 400,
  medium: 800,
  long: 4000,
};
export function maxTokensFor(_0x4b9af5) {
  return MAX_TOKENS[_0x4b9af5.preset];
}
export function customLengthReminder(_0x543689, _0x56b5cd) {
  if (_0x56b5cd === "en") {
    return (
      "\n\n[Concise: ~" +
      _0x543689 +
      " words, hit the key points, no rambling.]"
    );
  } else {
    return (
      "\n\n[控制在 " +
      _0x543689 +
      " 字左右,简明扼要,抓核心要点,别啰嗦、别超字数。]"
    );
  }
}
export const MS_CAP = 600000;
export const isMs = (_0x15bd89) =>
  typeof _0x15bd89 === "number" && Number.isFinite(_0x15bd89);
export function markWire(_0x416f37, _0x5a3205, _0x2e95af = Date.now()) {
  try {
    if (
      _0x416f37 &&
      typeof _0x416f37 === "object" &&
      _0x416f37[_0x5a3205] === undefined &&
      isMs(_0x2e95af)
    ) {
      _0x416f37[_0x5a3205] = _0x2e95af;
    }
  } catch {}
}
const MARK_MAX = 8;
const SPEECH_MARK_STALE_MS = 30000;
export class FinalClock {
  constructor(_0x130478 = Date.now) {
    this.now = _0x130478;
  }
  marks = [];
  clock() {
    try {
      const _0x1a9bb9 = this.now();
      if (isMs(_0x1a9bb9)) {
        return _0x1a9bb9;
      } else {
        return 0;
      }
    } catch {
      return 0;
    }
  }
  speechStarted(_0x39adb4) {
    try {
      const _0x21e511 =
        typeof _0x39adb4?.itemId === "string" && _0x39adb4.itemId
          ? _0x39adb4.itemId
          : undefined;
      this.marks.push({
        at: this.clock(),
        ...(_0x21e511
          ? {
              itemId: _0x21e511,
            }
          : {}),
      });
      while (this.marks.length > MARK_MAX) {
        this.marks.shift();
      }
    } catch {}
  }
  speechStopped(_0x1e30c7) {
    try {
      const _0xf57673 = _0x1e30c7?.wallMs;
      if (!isMs(_0xf57673)) {
        return;
      }
      const _0x292d0a =
        typeof _0x1e30c7?.itemId === "string" && _0x1e30c7.itemId
          ? _0x1e30c7.itemId
          : undefined;
      const _0xdc82eb = _0x292d0a
        ? this.marks.find((_0x2b21fc) => _0x2b21fc.itemId === _0x292d0a)
        : this.marks.find((_0x43e5b3) => _0x43e5b3.endWall === undefined);
      if (_0xdc82eb && _0xdc82eb.endWall === undefined) {
        _0xdc82eb.endWall = _0xf57673;
      }
    } catch {}
  }
  final(_0x1d5027) {
    const _0x39525b = this.clock();
    try {
      const _0x57bdf6 = this.take(_0x1d5027, _0x39525b);
      if (!_0x57bdf6) {
        return {
          at: _0x39525b,
        };
      }
      const _0xd660cb = {
        at: _0x39525b,
      };
      if (_0x39525b >= _0x57bdf6.at) {
        _0xd660cb.speechMs = Math.min(_0x39525b - _0x57bdf6.at, MS_CAP);
      }
      if (_0x57bdf6.endWall !== undefined && _0x39525b >= _0x57bdf6.endWall) {
        _0xd660cb.endMs = Math.min(_0x39525b - _0x57bdf6.endWall, MS_CAP);
      }
      return _0xd660cb;
    } catch {
      return {
        at: _0x39525b,
      };
    }
  }
  dropped(_0x1e1e61) {
    try {
      this.take(_0x1e1e61, this.clock());
    } catch {}
  }
  reset() {
    this.marks = [];
  }
  take(_0x2ec1e5, _0x3dd295) {
    this.marks = this.marks.filter(
      (_0x12c27f) => _0x3dd295 - _0x12c27f.at <= SPEECH_MARK_STALE_MS,
    );
    const _0x10e4d1 =
      typeof _0x2ec1e5?.itemId === "string" && _0x2ec1e5.itemId
        ? _0x2ec1e5.itemId
        : undefined;
    if (_0x10e4d1) {
      const _0x25a863 = this.marks.findIndex(
        (_0x387051) => _0x387051.itemId === _0x10e4d1,
      );
      if (_0x25a863 < 0) {
        return null;
      }
      const _0xde8c4b = this.marks[_0x25a863];
      this.marks.splice(0, _0x25a863 + 1);
      return _0xde8c4b;
    }
    return this.marks.shift() || null;
  }
}
export function copilotSystemText(_0x43ccfa, _0x5e0a27) {
  return "[Resume]\n" + _0x43ccfa + "\n\n[Job Description]\n" + _0x5e0a27;
}
