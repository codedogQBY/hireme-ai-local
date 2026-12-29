export const WINDOW_SAMPLE_CAP = 1000;
const sessionState = new Map();
const SESSION_STATE_MAX = 16;
export function stateOf(_0x4ede4e) {
  let _0x376159 = sessionState.get(_0x4ede4e);
  if (!_0x376159) {
    _0x376159 = {
      seq: 0,
      stopped: false,
    };
    sessionState.set(_0x4ede4e, _0x376159);
    while (sessionState.size > SESSION_STATE_MAX) {
      sessionState.delete(sessionState.keys().next().value);
    }
  }
  return _0x376159;
}
export const SCREEN_CAPTURE_SETTINGS_URL =
  "x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture";
