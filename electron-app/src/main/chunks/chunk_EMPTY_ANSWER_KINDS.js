const EMPTY_ANSWER_KINDS = [
  "reasoning_only",
  "content_filter",
  "provider_busy",
  "no_events",
  "no_content",
];
export function emptyAnswerOf(_0xd1516) {
  try {
    let _0x532044 = _0xd1516;
    for (
      let _0x4b5c93 = 0;
      _0x4b5c93 < 4 && _0x532044 && typeof _0x532044 === "object";
      _0x4b5c93++
    ) {
      if (
        _0x532044.name === "EmptyAnswerError" &&
        EMPTY_ANSWER_KINDS.includes(_0x532044.kind)
      ) {
        return {
          kind: _0x532044.kind,
          noThink: _0x532044.noThink === true,
        };
      }
      _0x532044 = _0x532044.cause;
    }
  } catch {}
  return null;
}
export function emptyAnswerKindOf(_0x51251f) {
  return emptyAnswerOf(_0x51251f)?.kind ?? null;
}
export function emptyAnswerLine(
  _0x2b48c2,
  _0x30ea45,
  _0x1d5cfa,
  _0x50c5ac = false,
) {
  const _0x1531a0 = _0x1d5cfa !== "en";
  if (_0x2b48c2 === "cloud") {
    if (_0x1531a0) {
      return "AI 这次没有给出回答，请点「重答」再试一次";
    } else {
      return "The AI gave no answer this time. Click Retry to try again";
    }
  }
  switch (_0x30ea45) {
    case "reasoning_only":
      if (_0x50c5ac) {
        if (_0x1531a0) {
          return "你的自定义 API 开了「关闭思考」仍在思考，额度用完没给出回答，请点「重答」。反复出现：下一场换不思考的模型或选更长的回答";
        } else {
          return "Your custom API still thinks with Disable thinking on and ran out of budget before answering. Click Retry. If it keeps happening, use a model that does not think (or a longer answer) next session";
        }
      }
      if (_0x1531a0) {
        return "你的自定义 API 把输出额度都用在了思考上，没给出回答，请点「重答」。反复出现：下一场前打开「关闭思考」或选更长的回答";
      } else {
        return "Your custom API used its whole output budget thinking and gave no answer. Click Retry. If it keeps happening, turn on Disable thinking (or a longer answer) for your next session";
      }
    case "content_filter":
      if (_0x1531a0) {
        return "你的自定义 API 因内容审核没有给出回答，请点「重答」";
      } else {
        return "Your custom API withheld the answer (content filter). Click Retry";
      }
    case "provider_busy":
      if (_0x1531a0) {
        return "你的自定义 API 服务繁忙，这次没有给出回答，请稍后点「重答」";
      } else {
        return "Your custom API was overloaded and gave no answer. Click Retry in a moment";
      }
    case "no_events":
      if (_0x1531a0) {
        return "你的自定义 API 没有按流式返回回答（中转站不支持流式、VPN/代理截断，或地址不对），请点「重答」；反复出现请换线路或检查地址（一般以 /v1 结尾）";
      } else {
        return "Your custom API sent no streamed answer (relay without streaming, VPN/proxy cutting it, or a wrong address). Click Retry; if it keeps happening, change network or check the address (usually ends in /v1)";
      }
    default:
      if (_0x1531a0) {
        return "你的自定义 API 返回了空回答，请点「重答」；反复出现请检查模型名";
      } else {
        return "Your custom API returned an empty answer. Click Retry; if it keeps happening, check the model name";
      }
  }
}
