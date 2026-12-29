export const MAX_LOCAL_TOKENS = 1024;
const ONE_CHAR =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
const WORD = /[\p{L}\p{N}]/u;
const MARK = new RegExp("\\p{M}", "u");
const APOSTROPHE = new Set(["'", "’"]);
export function tokens(_0x3ac11c) {
  const _0x18a533 = [];
  let _0x40ca00 = 0;
  for (const _0x4af1e8 of _0x3ac11c) {
    const _0x589a48 = _0x4af1e8.normalize("NFKC").toLowerCase();
    for (const _0x1d7712 of _0x589a48) {
      _0x18a533.push({
        c: _0x1d7712,
        from: _0x40ca00,
        to: _0x40ca00 + _0x4af1e8.length,
      });
    }
    _0x40ca00 += _0x4af1e8.length;
  }
  const _0x2d9e27 = [];
  let _0x353be7 = null;
  for (let _0x1f8ded = 0; _0x1f8ded < _0x18a533.length; _0x1f8ded++) {
    const {
      c: _0x1f34b1,
      from: _0x27a434,
      to: _0x4e2882,
    } = _0x18a533[_0x1f8ded];
    if (ONE_CHAR.test(_0x1f34b1)) {
      _0x353be7 = null;
      _0x2d9e27.push({
        t: _0x1f34b1,
        from: _0x27a434,
        to: _0x4e2882,
      });
    } else if (WORD.test(_0x1f34b1) || (_0x353be7 && MARK.test(_0x1f34b1))) {
      if (_0x353be7) {
        _0x353be7.t += _0x1f34b1;
        _0x353be7.to = _0x4e2882;
      } else {
        _0x353be7 = {
          t: _0x1f34b1,
          from: _0x27a434,
          to: _0x4e2882,
        };
        _0x2d9e27.push(_0x353be7);
      }
    } else if (
      _0x353be7 &&
      APOSTROPHE.has(_0x1f34b1) &&
      _0x1f8ded + 1 < _0x18a533.length &&
      WORD.test(_0x18a533[_0x1f8ded + 1].c) &&
      !ONE_CHAR.test(_0x18a533[_0x1f8ded + 1].c)
    ) {
      _0x353be7.t += "'";
      _0x353be7.to = _0x4e2882;
    } else {
      _0x353be7 = null;
    }
  }
  return _0x2d9e27;
}
export const ASR_TIER_TIMINGS = {
  RECONNECT_GRACE_MS: 1000,
  SUSPECT_VOICE_MS: 1500,
  BATCH_SILENT_MS: 3000,
  SUSPECT_WINDOW_MS: 5000,
  STALL_PROBE_MS: 600,
  PROBE_EARLY_MS: 400,
  PROBE_HOLD_MS: 5000,
  LINE_END_MS: 0,
  LINE_END_PROBE_MS: 100,
  STALL_CONFIRM_AGE_MS: 800,
  STALL_LAG_MARGIN_MS: 300,
  ESCALATE_MS: 4000,
  ESCALATE_LONG_MS: 12000,
  ESCALATE_LEVEL: 0.5,
  NO_TEXT_BACKOFF_MS: 1000,
  RETURN_UP_MS: 3000,
  FAST_RETURN_REARM_MS: 30000,
  FAST_PAUSE_MS: 300,
  FAST_ANSWER_KEEP_MS: 3000,
  LOCAL_TOKEN_LAG_MS: 1300,
  OWED_LINE_MS: 1000,
  REPLAY_HOLD_MS: 10000,
  REPLAY_MAX_MS: 16000,
  CATCHUP_RATE: 2,
  CATCHUP_MAX_MS: 30000,
  LIVE_EVENT_MS: 1500,
  RETURN_MAX_LAG_MS: 300,
  CLOUD_SEGMENT_HOLD_MS: 10000,
  LOCAL_MAX_LAG_MS: 3000,
  LOCAL_SLOW_MS: 5000,
  SHADOW_MS: 60000,
  SUPPRESSED_TTL_MS: 60000,
};
export const DEFAULT_SILENCE_MS = 600;
export function pcmRms(_0x581b39) {
  const _0x373c24 = _0x581b39.length >> 1;
  if (_0x373c24 === 0) {
    return 0;
  }
  let _0x1fb005 = 0;
  for (let _0x4843a7 = 0; _0x4843a7 < _0x373c24; _0x4843a7++) {
    const _0x22d2ba = _0x581b39.readInt16LE(_0x4843a7 * 2);
    _0x1fb005 += _0x22d2ba * _0x22d2ba;
  }
  return Math.sqrt(_0x1fb005 / _0x373c24) / 32768;
}
export const CLOUD_TEXT_EVENTS = [
  "transcript",
  "speech_started",
  "speech_stopped",
  "final_dropped",
  "final_suppressed",
  "utterance_end",
  "correction",
  "error",
];
export const LOCAL_TEXT_EVENTS = [
  "transcript",
  "speech_started",
  "speech_stopped",
  "final_dropped",
  "utterance_end",
];
export const SUPPRESSED_FINALS_MAX = 64;
export const OWED_MAX = 32;
export const OWED_LOG_MAX = 32;
