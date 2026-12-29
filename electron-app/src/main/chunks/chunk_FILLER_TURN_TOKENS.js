export const FILLER_TURN_TOKENS = Object.freeze([
  "嗯",
  "嗯哼",
  "啊",
  "哦",
  "噢",
  "喔",
  "呃",
  "额",
  "唔",
  "哈",
  "哇",
  "欸",
  "诶",
  "哎",
  "那个",
  "然后",
  "就是",
  "好",
  "好的",
  "好嘞",
  "好吧",
  "好了",
  "行",
  "行吧",
  "对",
  "对的",
  "是",
  "是的",
  "没错",
  "确实",
  "当然",
  "可以",
  "可以的",
  "没问题",
  "是这样",
  "是这样的",
  "有道理",
  "说得对",
  "说的对",
  "你说得对",
  "你说的对",
  "ok的",
  "明白",
  "明白了",
  "了解",
  "了解了",
  "知道了",
  "懂了",
  "收到",
  "原来如此",
  "我明白",
  "我明白了",
  "我知道了",
  "我了解",
  "我了解了",
  "我懂了",
  "理解",
  "我理解",
  "清楚",
  "清楚了",
  "收到了",
  "知道",
  "不错",
  "很好",
  "挺好",
  "挺好的",
  "非常好",
  "谢谢",
  "谢谢你",
  "谢谢您",
  "感谢",
  "没关系",
  "没事",
  "还不错",
  "挺不错",
  "挺不错的",
  "还可以",
  "那挺好",
  "那挺好的",
  "继续",
  "你继续",
  "你继续说",
  "你继续说吧",
  "请继续",
  "接着说",
  "你接着说",
  "uh",
  "uhh",
  "um",
  "umm",
  "uhm",
  "er",
  "erm",
  "hm",
  "hmm",
  "hmmm",
  "mm",
  "mmm",
  "mhm",
  "mhmm",
  "huh",
  "uhhuh",
  "mmhmm",
  "ah",
  "oh",
  "wow",
  "ok",
  "okay",
  "yeah",
  "yes",
  "yep",
  "yup",
  "right",
  "alright",
  "all right",
  "sure",
  "correct",
  "exactly",
  "indeed",
  "absolutely",
  "definitely",
  "of course",
  "got it",
  "gotcha",
  "i see",
  "makes sense",
  "that makes sense",
  "sounds good",
  "fair enough",
  "that's right",
  "that's fine",
  "that's good",
  "that's great",
  "no problem",
  "no worries",
  "understood",
  "i understand",
  "noted",
  "totally",
  "for sure",
  "okok",
  "cool",
  "great",
  "good",
  "very good",
  "nice",
  "perfect",
  "awesome",
  "excellent",
  "interesting",
  "thanks",
  "thank you",
  "very interesting",
  "that's interesting",
  "sounds great",
  "that sounds good",
  "go on",
  "keep going",
]);
const isAsciiWordChar = (_0x74c14e) =>
  (_0x74c14e >= "a" && _0x74c14e <= "z") ||
  (_0x74c14e >= "0" && _0x74c14e <= "9");
const APOSTROPHES = "'‘’`";
const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;
export function unitsOf(_0x12a2c7) {
  const _0x53f7f7 = [];
  let _0x123e95 = "";
  for (const _0x1f26cf of _0x12a2c7.normalize("NFKC").toLowerCase()) {
    if (isAsciiWordChar(_0x1f26cf)) {
      _0x123e95 += _0x1f26cf;
      continue;
    }
    if (APOSTROPHES.includes(_0x1f26cf)) {
      continue;
    }
    if (_0x123e95) {
      _0x53f7f7.push(_0x123e95);
      _0x123e95 = "";
    }
    if (LETTER_OR_DIGIT.test(_0x1f26cf)) {
      _0x53f7f7.push(_0x1f26cf);
    }
  }
  if (_0x123e95) {
    _0x53f7f7.push(_0x123e95);
  }
  return _0x53f7f7;
}
export function tokenIndex(_0x28b89e) {
  const _0x1671cf = new Map();
  const _0x3de02a = new Set();
  for (const _0x32c7c2 of _0x28b89e) {
    const _0x36bca7 = unitsOf(_0x32c7c2);
    if (!_0x36bca7.length) {
      continue;
    }
    _0x1671cf.set(_0x36bca7[0], [
      ...(_0x1671cf.get(_0x36bca7[0]) || []),
      _0x36bca7,
    ]);
    for (const _0x24ba60 of _0x36bca7) {
      _0x3de02a.add(_0x24ba60);
    }
  }
  return {
    byFirst: _0x1671cf,
    units: _0x3de02a,
  };
}
export function coverUnits(_0x4d5125, _0x38d9f7, _0xa1162) {
  if (!_0x4d5125.length) {
    return false;
  }
  const _0x134021 = _0xa1162 ? [..._0x38d9f7, _0xa1162] : _0x38d9f7;
  if (
    !_0x4d5125.every((_0x516cee) =>
      _0x134021.some((_0x3f22bb) => _0x3f22bb.units.has(_0x516cee)),
    )
  ) {
    return false;
  }
  const _0x27a725 = new Uint8Array(_0x4d5125.length + 1);
  _0x27a725[0] = 1;
  for (let _0x219c85 = 0; _0x219c85 < _0x4d5125.length; _0x219c85++) {
    if (!_0x27a725[_0x219c85]) {
      continue;
    }
    for (const _0x4d4823 of _0x134021) {
      const _0x5816c3 = _0x4d4823 === _0xa1162;
      for (const _0x2047d3 of _0x4d4823.byFirst.get(_0x4d5125[_0x219c85]) ||
        []) {
        if (_0x219c85 + _0x2047d3.length > _0x4d5125.length) {
          continue;
        }
        let _0x42089b = 1;
        while (
          _0x42089b < _0x2047d3.length &&
          _0x4d5125[_0x219c85 + _0x42089b] === _0x2047d3[_0x42089b]
        ) {
          _0x42089b++;
        }
        if (_0x42089b === _0x2047d3.length) {
          _0x27a725[_0x219c85 + _0x42089b] |= _0x5816c3
            ? 2
            : _0x27a725[_0x219c85];
        }
      }
    }
  }
  if (_0xa1162) {
    return (_0x27a725[_0x4d5125.length] & 2) !== 0;
  } else {
    return _0x27a725[_0x4d5125.length] !== 0;
  }
}
const FILLER_INDEX = tokenIndex(FILLER_TURN_TOKENS);
export function isFillerOnly(_0x776aa0) {
  if (typeof _0x776aa0 !== "string") {
    return false;
  }
  return coverUnits(unitsOf(_0x776aa0), [FILLER_INDEX]);
}
export const FOLLOW_UP_TOKENS = Object.freeze([
  "为什么",
  "为啥",
  "为何",
  "为什么不",
  "为什么这么做",
  "为什么这样做",
  "为什么这么设计",
  "为什么这样设计",
  "为什么选它",
  "何以见得",
  "为什么这么说",
  "为什么会这样",
  "为什么这样",
  "为什么会这么做",
  "为什么这么选",
  "举个例子",
  "举例",
  "举例子",
  "举个例",
  "举一个例子",
  "举几个例子",
  "举个栗子",
  "怎么优化",
  "如何优化",
  "怎么改进",
  "如何改进",
  "怎么实现",
  "如何实现",
  "怎么实现的",
  "怎么做",
  "怎么做的",
  "如何做",
  "怎么做到的",
  "怎么解决",
  "如何解决",
  "怎么解决的",
  "怎么处理",
  "如何处理",
  "怎么处理的",
  "怎么保证",
  "如何保证",
  "怎么理解",
  "怎么验证",
  "怎么衡量",
  "怎么设计",
  "如何设计",
  "怎么设计的",
  "怎么排查",
  "怎么定位",
  "怎么权衡",
  "怎么取舍",
  "然后呢",
  "后来呢",
  "之后呢",
  "接下来呢",
  "再然后呢",
  "结果呢",
  "原因呢",
  "结论呢",
  "依据呢",
  "数据呢",
  "效果呢",
  "还有呢",
  "还有吗",
  "还有别的吗",
  "还有其他的吗",
  "还有别的呢",
  "其他呢",
  "别的呢",
  "另外呢",
  "具体说说",
  "具体讲讲",
  "具体说一下",
  "具体讲一下",
  "具体说说看",
  "具体讲讲看",
  "具体一点",
  "具体点",
  "具体呢",
  "具体怎么做",
  "详细说说",
  "详细讲讲",
  "详细说一下",
  "详细讲一下",
  "详细点",
  "详细一点",
  "展开说说",
  "展开讲讲",
  "展开说一下",
  "展开讲一下",
  "展开一下",
  "展开讲",
  "展开说",
  "再展开一下",
  "什么意思",
  "啥意思",
  "区别呢",
  "有什么区别",
  "有啥区别",
  "区别是什么",
  "优缺点呢",
  "优点呢",
  "缺点呢",
  "好处呢",
  "坏处呢",
  "代价呢",
  "成本呢",
  "风险呢",
  "瓶颈呢",
  "难点呢",
  "why",
  "why not",
  "why so",
  "why is that",
  "how",
  "how so",
  "how come",
  "how exactly",
  "in what way",
  "what for",
  "like what",
  "give me an example",
  "give an example",
  "what else",
  "anything else",
  "then what",
  "what then",
  "what next",
  "what happened next",
  "what do you mean",
  "elaborate",
  "please elaborate",
  "can you elaborate",
  "could you elaborate",
  "elaborate on that",
  "tell me more",
  "tell me more about that",
  "more details",
  "any details",
  "go deeper",
  "how did you do that",
  "how did you do it",
  "how would you do that",
  "why did you do that",
]);
export const FOLLOW_UP_ASK_TOKENS = Object.freeze([
  "比如",
  "比如说",
  "例如",
  "譬如",
  "比方说",
  "打个比方",
  "具体来说",
  "多少",
  "多久",
  "多长时间",
  "多大",
  "多快",
  "几个",
  "几次",
  "几年",
  "几个人",
  "哪个",
  "哪些",
  "哪种",
  "如何",
  "怎么讲",
  "for example",
  "for instance",
  "such as",
  "example",
  "examples",
  "an example",
  "and then",
  "meaning",
  "the reason",
]);
