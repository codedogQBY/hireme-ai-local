import { errorKindOf, httpStatusOf, outcomeOfError } from "./chunk_layersOf.js";
import { emptyAnswerLine, emptyAnswerOf } from "./chunk_EMPTY_ANSWER_KINDS.js";
const OWN_AI_ZH = "，也可以关掉自定义 API 改用即答侠自带的";
const OWN_AI_EN = ". Or switch Custom API off";
export function customApiFailureLine(_0x29f1cf, _0x568dbc, _0x1f2e4d) {
  const _0x4ad1f2 = _0x1f2e4d !== "en";
  const _0x428966 = emptyAnswerOf(_0x29f1cf);
  if (_0x428966) {
    return emptyAnswerLine(
      "custom",
      _0x428966.kind,
      _0x4ad1f2 ? "zh" : "en",
      _0x428966.noThink,
    );
  }
  if (outcomeOfError(_0x29f1cf) === "stalled") {
    if (_0x4ad1f2) {
      return "你的自定义 API 长时间没有新内容，已中断，请重答（推理模型可勾「关闭思考」）";
    } else {
      return "Your custom API stopped sending. Retry (reasoning model: turn on Disable thinking)";
    }
  }
  const _0x28f245 = httpStatusOf(_0x29f1cf);
  switch (errorKindOf(_0x29f1cf, _0x568dbc)) {
    case "http401":
      if (_0x4ad1f2) {
        return "你的自定义 API 返回 401，请检查 key";
      } else {
        return "Your custom API returned 401. Check the key";
      }
    case "http403":
      if (_0x4ad1f2) {
        return "你的自定义 API 返回 403，请检查 key 的权限";
      } else {
        return "Your custom API returned 403. Check what the key is allowed to use";
      }
    case "http429":
      if (_0x4ad1f2) {
        return (
          "你的自定义 API 返回 429，余额或额度不足（或请求太频繁）" + OWN_AI_ZH
        );
      } else {
        return (
          "Your custom API returned 429: quota used up or rate-limited" +
          OWN_AI_EN
        );
      }
    case "http408":
      if (_0x4ad1f2) {
        return "你的自定义 API 返回 408（请求超时），请重试";
      } else {
        return "Your custom API returned 408 (request timeout). Retry";
      }
    case "http4xx":
      if (_0x28f245 === 402) {
        if (_0x4ad1f2) {
          return "你的自定义 API 返回 402，余额或额度不足" + OWN_AI_ZH;
        } else {
          return (
            "Your custom API returned 402: balance or quota used up" + OWN_AI_EN
          );
        }
      }
      if (_0x28f245 === 404) {
        if (_0x4ad1f2) {
          return "你的自定义 API 返回 404，请检查模型名和接口地址";
        } else {
          return "Your custom API returned 404. Check the model name and the address";
        }
      }
      if (_0x28f245 === 413) {
        if (_0x4ad1f2) {
          return "你的自定义 API 返回 413，内容太大，请精简简历或知识库";
        } else {
          return "Your custom API returned 413: request too large. Shorten the resume or knowledge base";
        }
      }
      if (_0x28f245 === 400 || _0x28f245 === 422) {
        if (_0x4ad1f2) {
          return "你的自定义 API 返回 " + _0x28f245 + "，请检查模型名是否正确";
        } else {
          return (
            "Your custom API returned " + _0x28f245 + ". Check the model name"
          );
        }
      }
      if (_0x4ad1f2) {
        return "你的自定义 API 返回 " + _0x28f245 + "，请检查自定义 API 设置";
      } else {
        return (
          "Your custom API returned " +
          _0x28f245 +
          ". Check the custom API settings"
        );
      }
    case "http5xx":
      if (_0x4ad1f2) {
        return "你的自定义 API 服务端出错（" + _0x28f245 + "），请稍后重试";
      } else {
        return (
          "Your custom API had a server error (" + _0x28f245 + "). Retry later"
        );
      }
    case "network":
      if (_0x4ad1f2) {
        return "连不上你的自定义 API 地址，请检查地址和网络（海外 API 需开代理）";
      } else {
        return "Can't reach your custom API address. Check the address and your network (or proxy)";
      }
    case "tls":
      if (_0x4ad1f2) {
        return "连不上你的自定义 API 地址：证书校验失败，请检查地址";
      } else {
        return "Can't reach your custom API address: its certificate was rejected. Check the address";
      }
    case "timeout_first_byte":
      if (_0x4ad1f2) {
        return "你的自定义 API 迟迟没有响应，请重试或换更快的模型";
      } else {
        return "Your custom API did not respond in time. Retry, or pick a faster model";
      }
    case "in_stream":
      if (_0x4ad1f2) {
        return "你的自定义 API 中途断开了，请重答";
      } else {
        return "Your custom API dropped mid-answer. Retry";
      }
    default:
      if (_0x4ad1f2) {
        return "你的自定义 API 出错了，请检查自定义 API 设置后重试";
      } else {
        return "Your custom API failed. Check the custom API settings and retry";
      }
  }
}
