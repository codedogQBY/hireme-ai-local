export const SUPPRESS_NOTICE_GAP_MS = 8000;
export const OTHER_WINDOW_LINES = 10;
export const OTHER_WINDOW_CHARS = 1500;
export const LINE_RECORDS_MAX = 300;
export const RULE_UNDO_MS = 60000;
const ASR_SILENCE_AFTER_SEC_RANGE = [60, 600];
const ASR_SILENCE_DEFAULT_AFTER_SEC = 150;
export function parseAsrSilence(_0x1be227) {
  if (!_0x1be227 || typeof _0x1be227 !== "object" || Array.isArray(_0x1be227)) {
    return null;
  }
  const _0x3c0ab3 = _0x1be227.afterSec;
  if (_0x3c0ab3 === undefined) {
    return {
      afterSec: ASR_SILENCE_DEFAULT_AFTER_SEC,
    };
  }
  const [_0x4fe53c, _0x47ba86] = ASR_SILENCE_AFTER_SEC_RANGE;
  if (
    typeof _0x3c0ab3 !== "number" ||
    !Number.isInteger(_0x3c0ab3) ||
    _0x3c0ab3 < _0x4fe53c ||
    _0x3c0ab3 > _0x47ba86
  ) {
    return null;
  }
  return {
    afterSec: _0x3c0ab3,
  };
}
