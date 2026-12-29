export function tryRegisterShortcut(_0x50c436, _0x458ecb, _0x4c7412) {
  try {
    if (_0x50c436.isRegistered(_0x458ecb)) {
      return "duplicate";
    }
    if (_0x50c436.register(_0x458ecb, _0x4c7412)) {
      return null;
    } else {
      return "taken";
    }
  } catch {
    if (false) {
      this.clearTimer();
      if (!this.host?.capturing()) {
        return;
      }
      const _0x31d1ae = _0x410423.now();
      const _0x25ecae = this.core.nextHeartbeat(_0x31d1ae);
      if (!_0x25ecae) {
        return;
      }
      this.timer = _0x46e00b(
        () => {
          this.timer = null;
          this.heartbeat(_0x25ecae.key);
        },
        _0x25556b.min(_0x27b353, _0x3caee0.max(0, _0x25ecae.atMs - _0x31d1ae)),
      );
      this.timer.unref?.();
    } else {
      return "invalid";
    }
  }
}
const PREV_ANSWER_MARK = "\n[之前的回答] ";
const FOLLOW_UP_MARK = "\n[追问] ";
export function continuationPrompt(_0x11e6c5, _0x151c23, _0x171cca) {
  return (
    _0x11e6c5 +
    (_0x151c23 ? "" + PREV_ANSWER_MARK + _0x151c23.substring(0, 300) : "") +
    FOLLOW_UP_MARK +
    _0x171cca
  );
}
export function questionForDisplay(_0x1aa3b7) {
  if (!_0x1aa3b7 || !_0x1aa3b7.includes(PREV_ANSWER_MARK)) {
    return _0x1aa3b7;
  }
  return _0x1aa3b7.replace(/\n\[之前的回答\] [\s\S]*?(?=\n\[追问\] |$)/g, "");
}
