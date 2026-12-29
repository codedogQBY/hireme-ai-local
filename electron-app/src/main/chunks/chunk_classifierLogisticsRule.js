import {
  INCOMPLETE_WAIT_RANGE,
  MERGE_WAIT_OPEN_RANGE,
  MERGE_WAIT_PLAIN_RANGE,
} from "./chunk_MERGE_WAIT_OPEN_RANGE.js";
export function classifierLogisticsRule(_0x5b530d) {
  if (_0x5b530d) {
    return "\n- 如果是对候选人提出的关于通话本身的请求或指令（开摄像头、共享屏幕、能不能听到、声音/网络/静音问题、请稍等），这不是面试问题，回答 INCOMPLETE";
  } else {
    return "\n- If it is a request or instruction to the candidate about the call itself (camera, screen sharing, can you hear me, audio/network/mute problems, please wait), it is not a question: answer INCOMPLETE";
  }
}
export const TURN_LATENCY_DEFAULTS = Object.freeze({
  speculate: "off",
  mergeWaitPunctMs: 300,
  vadSilenceMs: 600,
  classifyCapMs: 800,
  specDelayMs: 0,
  mergeWaitOpenMs: 800,
  mergeWaitPlainMs: 600,
  incompleteWaitMs: 2000,
});
const MERGE_WAIT_PUNCT_RANGE = [0, 300];
const VAD_SILENCE_RANGE = [300, 1200];
const CLASSIFY_CAP_RANGE = [200, 800];
const SPEC_DELAY_RANGE = [0, 800];
export const INCOMPLETE_SPEAKING_MS = 2000;
export const INCOMPLETE_SPEAKING_MAX_MS = 8000;
const inRange$1 = (_0x1f0501, _0x15a13a) =>
  Number.isInteger(_0x1f0501) &&
  _0x1f0501 >= _0x15a13a[0] &&
  _0x1f0501 <= _0x15a13a[1];
export function parseTurnLatency(_0x140505) {
  const _0x10c875 = {
    ...TURN_LATENCY_DEFAULTS,
  };
  if (!_0x140505 || typeof _0x140505 !== "object" || Array.isArray(_0x140505)) {
    return _0x10c875;
  }
  const _0x3df849 = _0x140505;
  const _0x400ff9 = _0x3df849.speculate;
  if (_0x400ff9 === "off" || _0x400ff9 === "punct" || _0x400ff9 === "all") {
    _0x10c875.speculate = _0x400ff9;
  }
  const _0x24d9ce = _0x3df849.mergeWaitPunctMs;
  if (inRange$1(_0x24d9ce, MERGE_WAIT_PUNCT_RANGE)) {
    _0x10c875.mergeWaitPunctMs = _0x24d9ce;
  }
  const _0x1cbe65 = _0x3df849.vadSilenceMs;
  if (inRange$1(_0x1cbe65, VAD_SILENCE_RANGE)) {
    _0x10c875.vadSilenceMs = _0x1cbe65;
  }
  const _0x4cdfb1 = _0x3df849.classifyCapMs;
  if (inRange$1(_0x4cdfb1, CLASSIFY_CAP_RANGE)) {
    _0x10c875.classifyCapMs = _0x4cdfb1;
  }
  const _0x38381d = _0x3df849.specDelayMs;
  if (inRange$1(_0x38381d, SPEC_DELAY_RANGE)) {
    _0x10c875.specDelayMs = _0x38381d;
  }
  const _0x1654a3 = _0x3df849.mergeWaitOpenMs;
  if (inRange$1(_0x1654a3, MERGE_WAIT_OPEN_RANGE)) {
    _0x10c875.mergeWaitOpenMs = _0x1654a3;
  }
  const _0x3f1049 = _0x3df849.mergeWaitPlainMs;
  if (inRange$1(_0x3f1049, MERGE_WAIT_PLAIN_RANGE)) {
    _0x10c875.mergeWaitPlainMs = _0x3f1049;
  }
  const _0x2d246e = _0x3df849.incompleteWaitMs;
  if (inRange$1(_0x2d246e, INCOMPLETE_WAIT_RANGE)) {
    _0x10c875.incompleteWaitMs = _0x2d246e;
  }
  return _0x10c875;
}
