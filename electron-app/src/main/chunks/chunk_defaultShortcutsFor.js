function defaultShortcutsFor(_0x2b028b) {
  const _0x126299 = (_0x14e3bf, _0x7f9421) => {
    if (_0x2b028b) {
      return _0x14e3bf;
    }
    return _0x7f9421;
  };
  return {
    toggleWindow: _0x126299("Command+Shift+H", "Control+Shift+H"),
    answerNow: _0x126299("Command+Return", "Control+Return"),
    retry: _0x126299("Command+Backspace", "Control+Backspace"),
    scrollUp: _0x126299("Command+Up", "Control+Up"),
    scrollDown: _0x126299("Command+Down", "Control+Down"),
    capture: _0x126299("Command+Shift+C", "Control+Shift+C"),
    togglePause: _0x126299("Command+Shift+P", "Control+Shift+P"),
    toggleSolver: _0x126299("Command+Shift+S", "Control+Shift+S"),
    appendShot: _0x126299("Command+Shift+E", "Control+Shift+E"),
    findBug: _0x126299("Command+Shift+B", "Control+Shift+B"),
    toggleAnswerMode: _0x126299("Command+Shift+A", "Control+Shift+A"),
    focusInput: _0x126299("Command+Shift+I", "Control+Shift+I"),
    showMain: _0x126299("Command+Shift+M", "Control+Shift+M"),
    phoneSync: _0x126299("Command+Shift+L", "Control+Shift+L"),
    endSession: _0x126299("Command+Shift+Q", "Control+Shift+Q"),
    moveUp: _0x126299("Command+Option+Up", "Control+Alt+Up"),
    moveDown: _0x126299("Command+Option+Down", "Control+Alt+Down"),
    moveLeft: _0x126299("Command+Option+Left", "Control+Alt+Left"),
    moveRight: _0x126299("Command+Option+Right", "Control+Alt+Right"),
    notesTabPrev: _0x126299("Command+Shift+[", "Control+Shift+["),
    notesTabNext: _0x126299("Command+Shift+]", "Control+Shift+]"),
    stopBroadcast: _0x126299("Command+Shift+X", "Control+Shift+X"),
    toggleNotes: "",
    toggleClickThrough: _0x126299("Command+Shift+Y", "Control+Shift+Y"),
    speakerMuteLast: "",
    speakerOnlyLast: "",
    speakerResetAll: "",
    customCmd1: "",
    customCmd2: "",
    customCmd3: "",
  };
}
let NativeAudioClass = null;
export const loadNativeAudio = async () => {
  if (NativeAudioClass) {
    return NativeAudioClass;
  }
  try {
    const _0x46191c = await import("native-audio-node");
    NativeAudioClass = _0x46191c.SystemAudioRecorder;
    console.log("[AudioCapture] native-audio-node loaded successfully");
    return NativeAudioClass;
  } catch (_0x4abcff) {
    console.warn(
      "[AudioCapture] native-audio-node not available:",
      _0x4abcff.message,
    );
    return null;
  }
};
export const isMac = process.platform === "darwin";
export const DEFAULT_SHORTCUTS = defaultShortcutsFor(isMac);
