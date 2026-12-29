export const FOLLOW_UP_COMPANION_TOKENS = Object.freeze([
  "那",
  "那么",
  "所以",
  "但是",
  "可是",
  "不过",
  "那你",
  "你",
  "您",
  "请",
  "请你",
  "麻烦",
  "麻烦你",
  "能",
  "能不能",
  "可不可以",
  "再",
  "一下",
  "呢",
  "吗",
  "吧",
  "呀",
  "嘛",
  "啦",
  "and",
  "so",
  "but",
  "then",
  "please",
  "can you",
  "could you",
  "would you",
  "you",
  "a bit",
  "a little",
  "more",
]);
export const NO_ANSWER_TOKENS = Object.freeze([
  "对吧",
  "是吧",
  "对吗",
  "是吗",
  "好吗",
  "行吗",
  "可以吗",
  "是不是",
  "对不对",
  "好不好",
  "行不行",
  "是这样吗",
  "是这样吧",
  "真的",
  "真的吗",
  "真的假的",
  "什么",
  "啥",
  "懂吗",
  "懂了吗",
  "明白吗",
  "明白了吗",
  "清楚吗",
  "知道吗",
  "听懂了吗",
  "在吗",
  "在不在",
  "喂",
  "你好",
  "您好",
  "哈喽",
  "你说",
  "您说",
  "你说说看",
  "说说看",
  "你讲",
  "你来讲",
  "你来说",
  "你先说",
  "请讲",
  "请说",
  "说吧",
  "讲吧",
  "你说吧",
  "开始吧",
  "准备好了吗",
  "好了吗",
  "对么",
  "是么",
  "好么",
  "行么",
  "可以么",
  "懂么",
  "明白么",
  "真的么",
  "对不",
  "是不",
  "好不",
  "行不",
  "对伐",
  "是伐",
  "好伐",
  "好了没",
  "对没",
  "是没",
  "这样",
  "这样子",
  "咦",
  "嘿",
  "really",
  "sorry",
  "pardon",
  "pardon me",
  "excuse me",
  "what",
  "is it",
  "isnt it",
  "is that so",
  "is that right",
  "is that true",
  "you know",
  "you see",
  "see",
  "hello",
  "hi",
  "hey",
  "are you there",
  "you there",
  "go ahead",
  "please go ahead",
  "ready",
  "are you ready",
  "no",
]);
export const CONTENT_STRIP_TOKENS = Object.freeze([
  "呃",
  "嗯",
  "啊",
  "哦",
  "那个",
  "这个",
  "就是说",
  "怎么说呢",
  "你看",
  "我觉得",
  "我的话",
  "你的话",
  "对吧",
  "是吧",
  "uh",
  "um",
  "hmm",
  "like",
  "you know",
  "i mean",
  "well",
  "so",
]);
export const PRONOUN_TOKENS = Object.freeze([
  "我",
  "我们",
  "你们",
  "他",
  "她",
  "他们",
  "它",
  "大家",
  "咱们",
]);
function sampleFormatOf(_0x376857) {
  if (!_0x376857) {
    return null;
  }
  const _0x416cc5 =
    typeof _0x376857.encoding === "string"
      ? _0x376857.encoding.toLowerCase()
      : "";
  if (_0x416cc5 === "pcm_f32le") {
    return "f32le";
  }
  if (_0x416cc5 === "pcm_s16le") {
    return "s16le";
  }
  if (_0x416cc5) {
    return null;
  }
  if (_0x376857.isFloat === true && _0x376857.bitsPerChannel === 32) {
    return "f32le";
  }
  if (_0x376857.isFloat === false && _0x376857.bitsPerChannel === 16) {
    return "s16le";
  }
  return null;
}
function float32leToPcm16(_0x452bed) {
  const _0x39ce7c = _0x452bed.length >> 2;
  const _0x2aba9c = new Int16Array(_0x39ce7c);
  const _0x545986 = (_0x452bed.byteOffset & 3) === 0;
  const _0x69d778 = _0x545986
    ? new Float32Array(_0x452bed.buffer, _0x452bed.byteOffset, _0x39ce7c)
    : null;
  for (let _0x3a08cb = 0; _0x3a08cb < _0x39ce7c; _0x3a08cb++) {
    const _0xbae289 = Math.max(
      -1,
      Math.min(
        1,
        _0x69d778
          ? _0x69d778[_0x3a08cb]
          : _0x452bed.readFloatLE(_0x3a08cb << 2),
      ),
    );
    _0x2aba9c[_0x3a08cb] =
      _0xbae289 < 0 ? _0xbae289 * 32768 : _0xbae289 * 32767;
  }
  return Buffer.from(
    _0x2aba9c.buffer,
    _0x2aba9c.byteOffset,
    _0x2aba9c.byteLength,
  );
}
class Pcm16Normalizer {
  fmt = "f32le";
  carry = null;
  get format() {
    return this.fmt;
  }
  setFormat(_0x427470) {
    const _0x288da3 = sampleFormatOf(_0x427470);
    if (!_0x288da3) {
      return false;
    }
    if (_0x288da3 !== this.fmt) {
      this.carry = null;
    }
    this.fmt = _0x288da3;
    return true;
  }
  push(_0x562c13) {
    const _0x2ea422 = this.fmt === "f32le" ? 4 : 2;
    const _0x3d92de = this.carry
      ? Buffer.concat([this.carry, _0x562c13])
      : _0x562c13;
    const _0x15ca10 = _0x3d92de.length - (_0x3d92de.length % _0x2ea422);
    this.carry =
      _0x15ca10 < _0x3d92de.length
        ? Buffer.from(_0x3d92de.subarray(_0x15ca10))
        : null;
    const _0x3f3234 =
      _0x15ca10 < _0x3d92de.length
        ? _0x3d92de.subarray(0, _0x15ca10)
        : _0x3d92de;
    if (this.fmt === "f32le") {
      return float32leToPcm16(_0x3f3234);
    } else {
      return _0x3f3234;
    }
  }
}
export function onPcm16(_0x5b0b15, _0x35d50d, _0x40416b) {
  const _0x5cf36c = new Pcm16Normalizer();
  _0x5b0b15.on("metadata", (_0x4c550e) => {
    const _0x517d66 = _0x5cf36c.setFormat(_0x4c550e);
    const _0x22708 = _0x4c550e || {};
    const _0xa8b754 =
      (_0x22708.encoding || "?") +
      " " +
      (_0x22708.sampleRate ?? "?") +
      " Hz x" +
      (_0x22708.channelsPerFrame ?? "?") +
      " (" +
      (_0x22708.bitsPerChannel ?? "?") +
      " bit" +
      (_0x22708.isFloat ? " float" : "") +
      ")";
    if (!_0x517d66) {
      console.warn(
        "[" +
          _0x35d50d +
          "] unsupported capture format " +
          _0xa8b754 +
          "; still reading it as " +
          _0x5cf36c.format,
      );
    } else if (
      (_0x22708.sampleRate !== undefined && _0x22708.sampleRate !== 16000) ||
      (_0x22708.channelsPerFrame !== undefined &&
        _0x22708.channelsPerFrame !== 1)
    ) {
      console.warn(
        "[" +
          _0x35d50d +
          "] capture format " +
          _0xa8b754 +
          " is not the 16 kHz mono that was asked for",
      );
    } else {
      console.log(
        "[" + _0x35d50d + "] capture format " + _0xa8b754 + " -> s16le",
      );
    }
  });
  _0x5b0b15.on("data", (_0x72c24b) => {
    if (!_0x72c24b?.data?.length) {
      return;
    }
    const _0x77ddbb = _0x5cf36c.push(_0x72c24b.data);
    if (_0x77ddbb.length) {
      _0x40416b(_0x77ddbb);
    }
  });
}
