import electron from "electron";
import orphanBackstop from "./orphan-backstop.js";
orphanBackstop.startOrphanBackstop();
const electronAPI = {
  audio: {
    checkPermissions: () =>
      electron.ipcRenderer.invoke("audio:check-permissions"),
    checkScreenPermission: () =>
      electron.ipcRenderer.invoke("audio:check-screen-permission"),
    ensureScreenPermission: () =>
      electron.ipcRenderer.invoke("audio:ensure-screen-permission"),
    startCapture: () => electron.ipcRenderer.invoke("audio:start-capture"),
    startSystemCapture: () =>
      electron.ipcRenderer.invoke("audio:start-system-capture"),
    hostAcquire: (_0x4a34a4) =>
      electron.ipcRenderer.invoke("audio:host-acquire", _0x4a34a4),
    startHostCapture: () =>
      electron.ipcRenderer.invoke("audio:start-host-capture"),
    hostOpenMic: () => electron.ipcRenderer.invoke("audio:host-open-mic"),
    onHostMicLost: (_0x55c9c7) => {
      const _0xb824e2 = () => _0x55c9c7();
      electron.ipcRenderer.on("audio:host-mic-lost", _0xb824e2);
      return () =>
        electron.ipcRenderer.removeListener("audio:host-mic-lost", _0xb824e2);
    },
    stopCapture: (_0x5f1853, _0xa60d41) =>
      electron.ipcRenderer.invoke("audio:stop-capture", _0x5f1853, _0xa60d41),
    abortStart: () => electron.ipcRenderer.invoke("audio:abort-start"),
    reportCaptureFailure: (_0x28d4a1) =>
      electron.ipcRenderer.invoke("audio:report-capture-failure", _0x28d4a1),
    getStatus: () => electron.ipcRenderer.invoke("audio:get-status"),
    sendData: (_0x509d01) => electron.ipcRenderer.send("audio:data", _0x509d01),
    reportCaptureEvent: (_0x962fca) =>
      electron.ipcRenderer.send("audio:capture-event", _0x962fca),
    restartCapture: () => electron.ipcRenderer.invoke("audio:restart-capture"),
    switchToMic: () => electron.ipcRenderer.invoke("audio:switch-to-mic"),
    precheckConfig: () => electron.ipcRenderer.invoke("audio:precheck-config"),
    precheckMac: () => electron.ipcRenderer.invoke("audio:precheck-mac"),
    sendMicPcm: (_0x1d9e92) =>
      electron.ipcRenderer.send("audio:mic-pcm", _0x1d9e92),
    setInputDevice: (_0x25bb05) =>
      electron.ipcRenderer.invoke("audio:set-input-device", _0x25bb05),
    setContext: (_0x2e9ffc) =>
      electron.ipcRenderer.invoke("audio:set-context", _0x2e9ffc),
    expandHotwords: (_0xde6b4d) =>
      electron.ipcRenderer.invoke("hotwords:expand", _0xde6b4d),
    addResumeSections: (_0x7daf42) =>
      electron.ipcRenderer.invoke("resume:add-sections", _0x7daf42),
    triggerEmergency: () =>
      electron.ipcRenderer.invoke("audio:trigger-emergency"),
    togglePause: () => electron.ipcRenderer.invoke("audio:toggle-pause"),
    cutAndAnswer: () => electron.ipcRenderer.invoke("audio:cut-and-answer"),
    toggleAnswerMode: () =>
      electron.ipcRenderer.invoke("audio:toggle-answer-mode"),
    answerSelection: (_0x51c5c8) =>
      electron.ipcRenderer.invoke("audio:answer-selection", _0x51c5c8),
    retryAnswer: () => electron.ipcRenderer.invoke("audio:retry-answer"),
    captureScreen: (_0x1f96c0) =>
      electron.ipcRenderer.invoke("audio:capture-screen", _0x1f96c0),
    setRegionCapture: (_0x5d02af) =>
      electron.ipcRenderer.invoke("audio:set-region-capture", _0x5d02af),
    glassesSetConfig: (_0xc3146b) =>
      electron.ipcRenderer.invoke("glasses:set-config", _0xc3146b),
    glassesProbe: () => electron.ipcRenderer.invoke("glasses:probe"),
    glassesTest: (_0x377497) =>
      electron.ipcRenderer.invoke("glasses:test", _0x377497),
    startFollowUp: () => electron.ipcRenderer.invoke("audio:start-followup"),
    stopFollowUp: () => electron.ipcRenderer.invoke("audio:stop-followup"),
    registerCaptureShortcut: (_0x1df7ec) =>
      electron.ipcRenderer.invoke("shortcut:register-capture", _0x1df7ec),
    unregisterCaptureShortcut: () =>
      electron.ipcRenderer.invoke("shortcut:unregister-capture"),
    updateToggleWindow: (_0x30288e) =>
      electron.ipcRenderer.invoke("shortcut:update-toggle-window", _0x30288e),
    probeShortcuts: (_0x47cd7b) =>
      electron.ipcRenderer.invoke("shortcut:probe", _0x47cd7b),
    onNoTranscript: (_0x3bad95) => {
      const _0x419778 = (_0x11a80e, _0x38eb7d) => _0x3bad95(_0x38eb7d);
      electron.ipcRenderer.on("audio:no-transcript", _0x419778);
      return () =>
        electron.ipcRenderer.removeListener("audio:no-transcript", _0x419778);
    },
    onStuck: (_0xe044ab) => {
      const _0x4bd141 = (_0xbab109, _0x5ebff0) => _0xe044ab(_0x5ebff0);
      electron.ipcRenderer.on("audio:stuck", _0x4bd141);
      return () =>
        electron.ipcRenderer.removeListener("audio:stuck", _0x4bd141);
    },
    onNetworkEnv: (_0x275971) => {
      const _0x3ac90a = (_0x30bb22, _0x5f5dd7) => _0x275971(_0x5f5dd7);
      electron.ipcRenderer.on("network:env-status", _0x3ac90a);
      return () =>
        electron.ipcRenderer.removeListener("network:env-status", _0x3ac90a);
    },
    checkNetworkEnv: () => electron.ipcRenderer.invoke("network:check-now"),
    getNetworkEnv: () => electron.ipcRenderer.invoke("network:get-status"),
  },
  tts: {
    registerSpoken: (_0x5551bc) =>
      electron.ipcRenderer.send("tts:spoken", _0x5551bc),
    setActive: (_0x2519e0) =>
      electron.ipcRenderer.send("tts:active", _0x2519e0),
  },
  customApi: {
    test: (_0xd49516) =>
      electron.ipcRenderer.invoke("custom-api:test", _0xd49516),
  },
  overlay: {
    getTransparent: () =>
      electron.ipcRenderer.invoke("overlay:get-transparent"),
    setTransparent: (_0x5c98e2) =>
      electron.ipcRenderer.invoke("overlay:set-transparent", _0x5c98e2),
    getClickThrough: () =>
      electron.ipcRenderer.invoke("overlay:get-click-through"),
    setClickThrough: (_0x5d4c15) =>
      electron.ipcRenderer.invoke("overlay:set-click-through", _0x5d4c15),
    onClickThroughChanged: (_0x41aae3) => {
      const _0x21c7b8 = (_0x53e4ee, _0x3956cd) => _0x41aae3(_0x3956cd);
      electron.ipcRenderer.on("overlay:click-through-changed", _0x21c7b8);
      return () =>
        electron.ipcRenderer.removeListener(
          "overlay:click-through-changed",
          _0x21c7b8,
        );
    },
    setModalOpen: (_0x39ff4b, _0x22aee3) =>
      electron.ipcRenderer.invoke(
        "overlay:set-modal-open",
        _0x39ff4b,
        _0x22aee3,
      ),
    resizeTo: (_0x5243c2, _0x39cd0e) =>
      electron.ipcRenderer.send("overlay:resize-to", _0x5243c2, _0x39cd0e),
    resizeBegin: (_0x30682e) =>
      electron.ipcRenderer.send("overlay:resize-begin", _0x30682e),
    resizeMove: () => electron.ipcRenderer.send("overlay:resize-move"),
    resizeEnd: () => electron.ipcRenderer.invoke("overlay:resize-end"),
    getAntiSwitch: () => electron.ipcRenderer.invoke("overlay:get-anti-switch"),
    setAntiSwitch: (_0x4b3180) =>
      electron.ipcRenderer.invoke("overlay:set-anti-switch", _0x4b3180),
    onAntiSwitchChanged: (_0x22bdce) => {
      const _0x4d5fa5 = (_0x264e8a, _0x2aea22) => _0x22bdce(_0x2aea22);
      electron.ipcRenderer.on("overlay:anti-switch-changed", _0x4d5fa5);
      return () =>
        electron.ipcRenderer.removeListener(
          "overlay:anti-switch-changed",
          _0x4d5fa5,
        );
    },
  },
  recording: {
    getSave: () => electron.ipcRenderer.invoke("recording:get-save"),
    setSave: (_0x94e9ca) =>
      electron.ipcRenderer.invoke("recording:set-save", _0x94e9ca),
    openFolder: () => electron.ipcRenderer.invoke("recording:open-folder"),
    pcm: (_0xde7d23) => electron.ipcRenderer.invoke("recording:pcm", _0xde7d23),
    packets: (_0x2ea010, _0x182768, _0x39c961) =>
      electron.ipcRenderer.invoke(
        "recording:packets",
        _0x2ea010,
        _0x182768,
        _0x39c961,
      ),
  },
  disguise: {
    getPreset: () => electron.ipcRenderer.invoke("disguise:get-preset"),
    setPreset: (_0xc6f84b) =>
      electron.ipcRenderer.invoke("disguise:set-preset", _0xc6f84b),
  },
  diagnostic: {
    get: () => electron.ipcRenderer.invoke("diagnostic:get"),
    set: (_0x45c851) =>
      electron.ipcRenderer.invoke("diagnostic:set", _0x45c851),
  },
  transcript: {
    onUpdate: (_0x1d38e2) => {
      const _0x1f0265 = (_0x435868, _0x52f483) => _0x1d38e2(_0x52f483);
      electron.ipcRenderer.on("transcript:update", _0x1f0265);
      return () =>
        electron.ipcRenderer.removeListener("transcript:update", _0x1f0265);
    },
    finalPainted: (_0x26070c, _0x49e47b) =>
      electron.ipcRenderer.send("asr:final-painted", {
        finalId: _0x26070c,
        paintedAt: _0x49e47b,
      }),
    onMicUpdate: (_0x32078e) => {
      const _0xadc8de = (_0x4e2da3, _0x26f5eb) => _0x32078e(_0x26f5eb);
      electron.ipcRenderer.on("mic_transcript:update", _0xadc8de);
      return () =>
        electron.ipcRenderer.removeListener("mic_transcript:update", _0xadc8de);
    },
    onMicRetract: (_0x16e34d) => {
      const _0x1ea67f = (_0x1f0a30, _0x50bd07) => _0x16e34d(_0x50bd07);
      electron.ipcRenderer.on("mic_transcript:retract", _0x1ea67f);
      return () =>
        electron.ipcRenderer.removeListener(
          "mic_transcript:retract",
          _0x1ea67f,
        );
    },
    onCorrection: (_0x1609f0) => {
      const _0x42c91e = (_0x561c1c, _0x387480) => _0x1609f0(_0x387480);
      electron.ipcRenderer.on("transcript:correction", _0x42c91e);
      return () =>
        electron.ipcRenderer.removeListener("transcript:correction", _0x42c91e);
    },
    onMicCorrection: (_0x289523) => {
      const _0x19f753 = (_0x591540, _0x343b6f) => _0x289523(_0x343b6f);
      electron.ipcRenderer.on("mic_transcript:correction", _0x19f753);
      return () =>
        electron.ipcRenderer.removeListener(
          "mic_transcript:correction",
          _0x19f753,
        );
    },
    onError: (_0x5d0f98) => {
      const _0x5c0398 = (_0xf9e27c, _0x2e938d) => _0x5d0f98(_0x2e938d);
      electron.ipcRenderer.on("transcript:error", _0x5c0398);
      return () =>
        electron.ipcRenderer.removeListener("transcript:error", _0x5c0398);
    },
    onPaused: (_0x4ba0fe) => {
      const _0x1f37a0 = (_0x162e4a, _0x5361a5) => _0x4ba0fe(_0x5361a5);
      electron.ipcRenderer.on("transcription:paused", _0x1f37a0);
      return () =>
        electron.ipcRenderer.removeListener("transcription:paused", _0x1f37a0);
    },
    onCut: (_0x271abe) => {
      const _0x4b28b2 = (_0x5a17e0, _0x556616) => _0x271abe(_0x556616);
      electron.ipcRenderer.on("transcript:cut", _0x4b28b2);
      return () =>
        electron.ipcRenderer.removeListener("transcript:cut", _0x4b28b2);
    },
    onAnswerMode: (_0x3bd741) => {
      const _0x4a9fe6 = (_0x10bc5e, _0x2f5eda) => _0x3bd741(_0x2f5eda);
      electron.ipcRenderer.on("session:answer-mode", _0x4a9fe6);
      return () =>
        electron.ipcRenderer.removeListener("session:answer-mode", _0x4a9fe6);
    },
    onAsrStatus: (_0x3424a2) => {
      const _0x540f2e = (_0x3b1864, _0x5e1399) => _0x3424a2(_0x5e1399);
      electron.ipcRenderer.on("asr:status", _0x540f2e);
      return () => electron.ipcRenderer.removeListener("asr:status", _0x540f2e);
    },
  },
  billing: {
    get: () => electron.ipcRenderer.invoke("billing:get"),
    onUpdate: (_0x1b9775) => {
      const _0x5a5bcb = (_0x26c23e, _0xa425b6) => _0x1b9775(_0xa425b6);
      electron.ipcRenderer.on("billing:update", _0x5a5bcb);
      return () =>
        electron.ipcRenderer.removeListener("billing:update", _0x5a5bcb);
    },
    dismiss: (_0x575b8f) =>
      electron.ipcRenderer.send("billing:dismiss", _0x575b8f),
    openTopUp: () => electron.ipcRenderer.invoke("billing:open-top-up"),
  },
  suggestion: {
    onStart: (_0x4b393e) => {
      const _0x1d8ecb = (_0x378259, _0x35dfeb) => _0x4b393e(_0x35dfeb);
      electron.ipcRenderer.on("suggestion:start", _0x1d8ecb);
      return () =>
        electron.ipcRenderer.removeListener("suggestion:start", _0x1d8ecb);
    },
    onChunk: (_0x1488f5) => {
      const _0x37f477 = (_0x431934, _0x5b4e10) => _0x1488f5(_0x5b4e10);
      electron.ipcRenderer.on("suggestion:chunk", _0x37f477);
      return () =>
        electron.ipcRenderer.removeListener("suggestion:chunk", _0x37f477);
    },
    onEnd: (_0x583413) => {
      const _0xdf29a2 = (_0x243255, _0x56d686) => _0x583413(_0x56d686);
      electron.ipcRenderer.on("suggestion:end", _0xdf29a2);
      return () =>
        electron.ipcRenderer.removeListener("suggestion:end", _0xdf29a2);
    },
    onError: (_0xb291ac) => {
      const _0x3016a4 = (_0x902452, _0x27010b) => _0xb291ac(_0x27010b);
      electron.ipcRenderer.on("suggestion:error", _0x3016a4);
      return () =>
        electron.ipcRenderer.removeListener("suggestion:error", _0x3016a4);
    },
    onCancel: (_0x3689bf) => {
      const _0x65fb82 = (_0x47226a, _0x11a906) => _0x3689bf(_0x11a906);
      electron.ipcRenderer.on("suggestion:cancel", _0x65fb82);
      return () =>
        electron.ipcRenderer.removeListener("suggestion:cancel", _0x65fb82);
    },
    onTranslation: (_0x3f5916) => {
      const _0x285c42 = (_0x4aef7f, _0x467850) => _0x3f5916(_0x467850);
      electron.ipcRenderer.on("suggestion:translation", _0x285c42);
      return () =>
        electron.ipcRenderer.removeListener(
          "suggestion:translation",
          _0x285c42,
        );
    },
  },
  screenshot: {
    onCaptured: (_0x1ecc08) => {
      const _0x47d0fd = (_0x405fba, _0x2e423f) => _0x1ecc08(_0x2e423f);
      electron.ipcRenderer.on("screenshot:captured", _0x47d0fd);
      return () =>
        electron.ipcRenderer.removeListener("screenshot:captured", _0x47d0fd);
    },
  },
  screen: {
    getDisplays: () => electron.ipcRenderer.invoke("screen:getDisplays"),
  },
  clipboard: {
    write: (_0x558af6) =>
      electron.ipcRenderer.invoke("clipboard:write", _0x558af6),
  },
  stealth: {
    open: (_0x88023b, _0x38f2dd, _0x567c0a) =>
      electron.ipcRenderer.invoke(
        "stealth:open",
        _0x88023b,
        _0x38f2dd,
        _0x567c0a,
      ),
    close: () => electron.ipcRenderer.invoke("stealth:close"),
    toggleVisibility: () =>
      electron.ipcRenderer.invoke("stealth:toggle-visibility"),
    focusForTyping: () =>
      electron.ipcRenderer.invoke("stealth:focus-for-typing"),
    stopSession: () => electron.ipcRenderer.invoke("stealth:stop-session"),
    winCapability: () => electron.ipcRenderer.invoke("stealth:win-capability"),
    macosVersion: () => electron.ipcRenderer.invoke("system:macos-version"),
    isElevated: () => electron.ipcRenderer.invoke("system:is-elevated"),
    elevationKind: () => electron.ipcRenderer.invoke("system:elevation-kind"),
    openSystemSettings: (_0x3ce5c5) =>
      electron.ipcRenderer.invoke("system:open-settings", _0x3ce5c5),
    sendSuggestion: (_0x4e489e) =>
      electron.ipcRenderer.invoke("stealth:send-suggestion", _0x4e489e),
    onMode: (_0x21a6e0) => {
      const _0x3e7680 = (_0x55d325, _0x348f39) => _0x21a6e0(_0x348f39);
      electron.ipcRenderer.on("session:mode", _0x3e7680);
      return () =>
        electron.ipcRenderer.removeListener("session:mode", _0x3e7680);
    },
    onStopBroadcast: (_0x30bcad) => {
      const _0x52fd3f = () => _0x30bcad();
      electron.ipcRenderer.on("shortcut:stop-broadcast", _0x52fd3f);
      return () =>
        electron.ipcRenderer.removeListener(
          "shortcut:stop-broadcast",
          _0x52fd3f,
        );
    },
    getSessionState: () => electron.ipcRenderer.invoke("session:overlay-state"),
    onNewSuggestion: (_0x42db37) => {
      const _0x3b9c66 = (_0x2ebb62, _0x34e83a) => _0x42db37(_0x34e83a);
      electron.ipcRenderer.on("new-suggestion", _0x3b9c66);
      return () =>
        electron.ipcRenderer.removeListener("new-suggestion", _0x3b9c66);
    },
    onScroll: (_0x491773) => {
      const _0x4904db = (_0x38fbfe, _0x4122fc) => _0x491773(_0x4122fc);
      electron.ipcRenderer.on("overlay:scroll", _0x4904db);
      return () =>
        electron.ipcRenderer.removeListener("overlay:scroll", _0x4904db);
    },
    onCodingHint: (_0x19d5cc) => {
      const _0xd755a2 = (_0x2c3e08, _0x479427) => _0x19d5cc(_0x479427);
      electron.ipcRenderer.on("coding-hint:show", _0xd755a2);
      return () =>
        electron.ipcRenderer.removeListener("coding-hint:show", _0xd755a2);
    },
  },
  notes: {
    open: (_0x22fecf) => electron.ipcRenderer.invoke("notes:open", _0x22fecf),
    close: () => electron.ipcRenderer.invoke("notes:close"),
    toggle: (_0x2fb6be) =>
      electron.ipcRenderer.invoke("notes:toggle", _0x2fb6be),
    setContent: (_0x5ccda7) =>
      electron.ipcRenderer.invoke("notes:set-content", _0x5ccda7),
    getContent: () => electron.ipcRenderer.invoke("notes:get-content"),
    isOpen: () => electron.ipcRenderer.invoke("notes:is-open"),
    onClosed: (_0x1efd4f) => {
      const _0x151e53 = () => _0x1efd4f();
      electron.ipcRenderer.on("notes:closed", _0x151e53);
      return () =>
        electron.ipcRenderer.removeListener("notes:closed", _0x151e53);
    },
    onContent: (_0x195a70) => {
      const _0x5ae960 = (_0x3fc4f8, _0xa34a3c) => _0x195a70(_0xa34a3c);
      electron.ipcRenderer.on("notes:content", _0x5ae960);
      return () =>
        electron.ipcRenderer.removeListener("notes:content", _0x5ae960);
    },
    onTabShortcut: (_0x546596) => {
      const _0x3e6bcc = (_0x321738, _0x3a8e9d) => _0x546596(_0x3a8e9d);
      electron.ipcRenderer.on("notes:tab-shortcut", _0x3e6bcc);
      return () =>
        electron.ipcRenderer.removeListener("notes:tab-shortcut", _0x3e6bcc);
    },
  },
  problem: {
    list: () => electron.ipcRenderer.invoke("problem:list"),
    get: (_0x323c70) => electron.ipcRenderer.invoke("problem:get", _0x323c70),
    switch: (_0x4ca869) =>
      electron.ipcRenderer.invoke("problem:switch", _0x4ca869),
    onUpdated: (_0x5cac4f) => {
      const _0x2ce469 = (_0x281434, _0x54a1e9) => _0x5cac4f(_0x54a1e9);
      electron.ipcRenderer.on("problem:updated", _0x2ce469);
      return () =>
        electron.ipcRenderer.removeListener("problem:updated", _0x2ce469);
    },
  },
  window: {
    minimize: () => electron.ipcRenderer.invoke("window:minimize"),
    maximize: () => electron.ipcRenderer.invoke("window:maximize"),
    close: () => electron.ipcRenderer.invoke("window:close"),
    hide: () => electron.ipcRenderer.invoke("window:hide"),
    showMain: () => electron.ipcRenderer.invoke("window:show-main"),
    setPinned: (_0x7e9d7d) =>
      electron.ipcRenderer.invoke("window:set-pinned", _0x7e9d7d),
  },
  session: {
    saveTranscript: (_0x2ba0f5) =>
      electron.ipcRenderer.invoke("session:save-transcript", _0x2ba0f5),
    saveMicRecording: (_0x513703, _0x26c2ff, _0x481c92) =>
      electron.ipcRenderer.invoke(
        "session:save-mic-recording",
        _0x513703,
        _0x26c2ff,
        _0x481c92,
      ),
    saveSystemRecording: (_0x152bc7) =>
      electron.ipcRenderer.invoke("session:save-system-recording", _0x152bc7),
    holdRecording: (_0x17d1a1, _0xed7856) =>
      electron.ipcRenderer.invoke(
        "session:hold-recording",
        _0x17d1a1,
        _0xed7856,
      ),
    saveUserTranscriptRealtime: (_0x10a1eb, _0xd97c84) =>
      electron.ipcRenderer.invoke(
        "session:save-user-transcript-realtime",
        _0x10a1eb,
        _0xd97c84,
      ),
    list: () => electron.ipcRenderer.invoke("session:list"),
    countLong: (_0x16d3e5) =>
      electron.ipcRenderer.invoke("session:count-long", _0x16d3e5),
    get: (_0x240fa1) => electron.ipcRenderer.invoke("session:get", _0x240fa1),
    delete: (_0x53d882) =>
      electron.ipcRenderer.invoke("session:delete", _0x53d882),
    deleteAll: () => electron.ipcRenderer.invoke("session:delete-all"),
    setTitle: (_0x143f01, _0x3cd469) =>
      electron.ipcRenderer.invoke("session:set-title", _0x143f01, _0x3cd469),
    ofCloud: (_0x1f89c5) =>
      electron.ipcRenderer.invoke("session:of-cloud", _0x1f89c5),
    generateReviewStream: (_0x5991e6) =>
      electron.ipcRenderer.invoke("session:generate-review-stream", _0x5991e6),
    onReviewStart: (_0x2d8b64) => {
      const _0xec770f = (_0x4ffd29, _0x139305) => _0x2d8b64(_0x139305);
      electron.ipcRenderer.on("review:start", _0xec770f);
      return () =>
        electron.ipcRenderer.removeListener("review:start", _0xec770f);
    },
    onReviewQuestionDone: (_0x12419b) => {
      const _0x335bd1 = (_0x16e770, _0x159e3a) => _0x12419b(_0x159e3a);
      electron.ipcRenderer.on("review:question-done", _0x335bd1);
      return () =>
        electron.ipcRenderer.removeListener("review:question-done", _0x335bd1);
    },
    onReviewSummaryDone: (_0x403755) => {
      const _0x1ee51c = (_0x86ca3e, _0x5a5bc2) => _0x403755(_0x5a5bc2);
      electron.ipcRenderer.on("review:summary-done", _0x1ee51c);
      return () =>
        electron.ipcRenderer.removeListener("review:summary-done", _0x1ee51c);
    },
    onStartSession: (_0x248f23) => {
      const _0x1f63c6 = () => _0x248f23();
      electron.ipcRenderer.on("start-session", _0x1f63c6);
      return () =>
        electron.ipcRenderer.removeListener("start-session", _0x1f63c6);
    },
    onStopped: (_0x4b101e) => {
      const _0x5923b1 = () => _0x4b101e();
      electron.ipcRenderer.on("session:stopped", _0x5923b1);
      return () =>
        electron.ipcRenderer.removeListener("session:stopped", _0x5923b1);
    },
    onForceSave: (_0x59fe1b) => {
      const _0x3296a5 = () => _0x59fe1b();
      electron.ipcRenderer.on("session:force-save", _0x3296a5);
      return () =>
        electron.ipcRenderer.removeListener("session:force-save", _0x3296a5);
    },
    forceSaveDone: () => electron.ipcRenderer.send("session:force-save-done"),
    setUnsavedState: (_0x5f1109) =>
      electron.ipcRenderer.send("session:unsaved-state", _0x5f1109 === true),
  },
  auth: {
    getConfig: () => electron.ipcRenderer.invoke("auth:get-config"),
    setToken: (_0x6b0b0e, _0x5a03a3, _0x24256a) =>
      electron.ipcRenderer.invoke(
        "auth:set-token",
        _0x6b0b0e,
        _0x5a03a3,
        _0x24256a === true,
      ),
    getToken: () => electron.ipcRenderer.invoke("auth:get-token"),
    getEmail: () => electron.ipcRenderer.invoke("auth:get-email"),
    getAccountScope: () =>
      electron.ipcRenderer.invoke("auth:get-account-scope"),
    deleteAccount: () => electron.ipcRenderer.invoke("auth:delete-account"),
  },
  api: {
    request: (_0x251d66, _0x4a2539) =>
      electron.ipcRenderer.invoke("api:request", _0x251d66, _0x4a2539),
    requestCancel: (_0x5b5e63) =>
      electron.ipcRenderer.send("api:request-cancel", _0x5b5e63),
    streamOpen: (_0x2350c3, _0x4c348f, _0x5a2169) =>
      electron.ipcRenderer.send(
        "api:stream-open",
        _0x2350c3,
        _0x4c348f,
        _0x5a2169,
      ),
    streamCancel: (_0x2f93de) =>
      electron.ipcRenderer.send("api:stream-cancel", _0x2f93de),
    onStream: (_0xdd9a03) => {
      const _0xbf6d83 = (_0x59630a, _0xa30a88) => _0xdd9a03(_0xa30a88);
      electron.ipcRenderer.on("api:stream", _0xbf6d83);
      return () => electron.ipcRenderer.removeListener("api:stream", _0xbf6d83);
    },
  },
  apiBase: {
    onChange: (_0x5289c6) => {
      const _0x37b3c3 = (_0x12340b, _0x5bac56) => _0x5289c6(_0x5bac56);
      electron.ipcRenderer.on("api-base:changed", _0x37b3c3);
      return () =>
        electron.ipcRenderer.removeListener("api-base:changed", _0x37b3c3);
    },
  },
  copilot: {
    startSession: (_0x2157ad, _0x16aea1, _0x235383) =>
      electron.ipcRenderer.invoke(
        "copilot:start-session",
        _0x2157ad,
        _0x16aea1,
        _0x235383,
      ),
    endSession: (_0x6239d7) =>
      electron.ipcRenderer.invoke("copilot:end-session", _0x6239d7),
    getQuotaInfo: (_0x420e58) =>
      electron.ipcRenderer.invoke("copilot:get-quota-info", _0x420e58),
    answerChars: () => electron.ipcRenderer.invoke("copilot:answer-chars"),
  },
  screenshotSolver: {
    start: (_0x4f2c1a) =>
      electron.ipcRenderer.invoke("screenshot-solver:start", _0x4f2c1a),
    stop: () => electron.ipcRenderer.invoke("screenshot-solver:stop"),
    forceAnswer: () => electron.ipcRenderer.invoke("screenshot-solver:force"),
    appendShot: () =>
      electron.ipcRenderer.invoke("screenshot-solver:append-shot"),
    forceDebug: () => electron.ipcRenderer.invoke("screenshot-solver:debug"),
    getReviewShot: (_0x5262b5, _0x41ac7c) =>
      electron.ipcRenderer.invoke("solve-screenshot:get", _0x5262b5, _0x41ac7c),
    listReviewShots: (_0x599803) =>
      electron.ipcRenderer.invoke("solve-screenshot:list", _0x599803),
    sendMessage: (_0x344c78) =>
      electron.ipcRenderer.invoke("screenshot-solver:message", _0x344c78),
    setLang: (_0xa490f1, _0x488ee3) =>
      electron.ipcRenderer.invoke("screenshot-solver:set-lang", {
        progLang: _0xa490f1,
        framework: _0x488ee3,
      }),
    onRunning: (_0x2219e2) => {
      const _0x47e226 = (_0x4a408b, _0x22998a) => _0x2219e2(_0x22998a);
      electron.ipcRenderer.on("solver:running", _0x47e226);
      return () =>
        electron.ipcRenderer.removeListener("solver:running", _0x47e226);
    },
    onStack: (_0x2136b1) => {
      const _0x491dc4 = (_0x5b325f, _0x5e942e) => _0x2136b1(_0x5e942e);
      electron.ipcRenderer.on("solver:stack", _0x491dc4);
      return () =>
        electron.ipcRenderer.removeListener("solver:stack", _0x491dc4);
    },
  },
  localServer: {
    start: () => electron.ipcRenderer.invoke("local-server:start"),
    stop: () => electron.ipcRenderer.invoke("local-server:stop"),
    status: () => electron.ipcRenderer.invoke("local-server:status"),
  },
  mock: {
    saveSession: (_0x53afea) =>
      electron.ipcRenderer.invoke("mock:save-session", _0x53afea),
    listSessions: () => electron.ipcRenderer.invoke("mock:list-sessions"),
    getSession: (_0x1d161d) =>
      electron.ipcRenderer.invoke("mock:get-session", _0x1d161d),
    asrStart: (_0x150ee8) =>
      electron.ipcRenderer.invoke("mock:asr-start", _0x150ee8),
    asrStop: () => electron.ipcRenderer.invoke("mock:asr-stop"),
    asrSendAudio: (_0x448738) =>
      electron.ipcRenderer.send("mock:asr-audio", _0x448738),
    onAsrTranscript: (_0x93c43e) => {
      const _0x37c327 = (_0x593f1f, _0x316e1e) => _0x93c43e(_0x316e1e);
      electron.ipcRenderer.on("mock:asr-transcript", _0x37c327);
      return () =>
        electron.ipcRenderer.removeListener("mock:asr-transcript", _0x37c327);
    },
    onAsrUtteranceEnd: (_0x4e006d) => {
      const _0x4c3c8f = (_0x4126b1, _0xc1d4aa) => _0x4e006d(_0xc1d4aa);
      electron.ipcRenderer.on("mock:asr-utterance-end", _0x4c3c8f);
      return () =>
        electron.ipcRenderer.removeListener(
          "mock:asr-utterance-end",
          _0x4c3c8f,
        );
    },
    onAsrSpeechStarted: (_0x410a76) => {
      const _0x296c7d = (_0x3b72fb, _0x4c3200) => _0x410a76(_0x4c3200);
      electron.ipcRenderer.on("mock:asr-speech-started", _0x296c7d);
      return () =>
        electron.ipcRenderer.removeListener(
          "mock:asr-speech-started",
          _0x296c7d,
        );
    },
    onAsrDisconnected: (_0x102311) => {
      const _0x318ef5 = () => _0x102311();
      electron.ipcRenderer.on("mock:asr-disconnected", _0x318ef5);
      return () =>
        electron.ipcRenderer.removeListener("mock:asr-disconnected", _0x318ef5);
    },
    onAsrReconnected: (_0x2a46cd) => {
      const _0x128dae = () => _0x2a46cd();
      electron.ipcRenderer.on("mock:asr-reconnected", _0x128dae);
      return () =>
        electron.ipcRenderer.removeListener("mock:asr-reconnected", _0x128dae);
    },
    onAsrLink: (_0x2b6b09) => {
      const _0x82f430 = (_0x2d393a, _0x3ee5b7) => _0x2b6b09(_0x3ee5b7);
      electron.ipcRenderer.on("mock:asr-link", _0x82f430);
      return () =>
        electron.ipcRenderer.removeListener("mock:asr-link", _0x82f430);
    },
    onAsrError: (_0x103f28) => {
      const _0x4638fe = (_0x5007af, _0x4ce010) => _0x103f28(_0x4ce010);
      electron.ipcRenderer.on("mock:asr-error", _0x4638fe);
      return () =>
        electron.ipcRenderer.removeListener("mock:asr-error", _0x4638fe);
    },
  },
  mockEngine: {
    register: (_0x3bd92d) =>
      electron.ipcRenderer.invoke("mock-engine:register", _0x3bd92d),
    done: (_0x5ba9f4) =>
      electron.ipcRenderer.invoke("mock-engine:done", _0x5ba9f4),
    quit: (_0x42a486) =>
      electron.ipcRenderer.invoke("mock-engine:quit", _0x42a486),
  },
  resume: {
    getSaved: () => electron.ipcRenderer.invoke("resume:get-saved"),
    save: (_0x4b81be, _0x379ad3) =>
      electron.ipcRenderer.invoke("resume:save", _0x4b81be, _0x379ad3),
  },
  preferences: {
    get: () => electron.ipcRenderer.invoke("preferences:get"),
    save: (_0x51463d) =>
      electron.ipcRenderer.invoke("preferences:save", _0x51463d),
  },
  shortcuts: {
    onConfig: (_0x46c228) => {
      const _0x472689 = (_0x335b88, _0x4182c0) => _0x46c228(_0x4182c0);
      electron.ipcRenderer.on("session:shortcuts", _0x472689);
      return () =>
        electron.ipcRenderer.removeListener("session:shortcuts", _0x472689);
    },
    onToggleSolver: (_0x40d003) => {
      const _0x5ce107 = () => _0x40d003();
      electron.ipcRenderer.on("shortcut:toggle-solver", _0x5ce107);
      return () =>
        electron.ipcRenderer.removeListener(
          "shortcut:toggle-solver",
          _0x5ce107,
        );
    },
    onFocusInput: (_0x4cb7cf) => {
      const _0x1e65cf = () => _0x4cb7cf();
      electron.ipcRenderer.on("shortcut:focus-input", _0x1e65cf);
      return () =>
        electron.ipcRenderer.removeListener("shortcut:focus-input", _0x1e65cf);
    },
    onTogglePhone: (_0x324d9c) => {
      const _0x2f26dd = () => _0x324d9c();
      electron.ipcRenderer.on("shortcut:toggle-phone", _0x2f26dd);
      return () =>
        electron.ipcRenderer.removeListener("shortcut:toggle-phone", _0x2f26dd);
    },
    onEndSession: (_0x30e168) => {
      const _0x86ee9a = () => _0x30e168();
      electron.ipcRenderer.on("shortcut:end-session", _0x86ee9a);
      return () =>
        electron.ipcRenderer.removeListener("shortcut:end-session", _0x86ee9a);
    },
    onToggleNotes: (_0x283cf9) => {
      const _0x118544 = () => _0x283cf9();
      electron.ipcRenderer.on("shortcut:toggle-notes", _0x118544);
      return () =>
        electron.ipcRenderer.removeListener("shortcut:toggle-notes", _0x118544);
    },
    onFailures: (_0x164859) => {
      const _0x3a0f51 = (_0xcb6998, _0xe77e8e) => _0x164859(_0xe77e8e);
      electron.ipcRenderer.on("session:shortcut-failures", _0x3a0f51);
      return () =>
        electron.ipcRenderer.removeListener(
          "session:shortcut-failures",
          _0x3a0f51,
        );
    },
  },
  theme: {
    sync: (_0x2d8674, _0x376440, _0x5a6c54) =>
      electron.ipcRenderer.send("theme:sync", _0x2d8674, _0x376440, _0x5a6c54),
    onChanged: (_0x585e6c) => {
      const _0x4a200d = (_0x582037, _0x426e73) => _0x585e6c(_0x426e73);
      electron.ipcRenderer.on("theme:changed", _0x4a200d);
      return () =>
        electron.ipcRenderer.removeListener("theme:changed", _0x4a200d);
    },
  },
  overlayPreview: {
    open: (_0x14b1b2) =>
      electron.ipcRenderer.invoke("overlay:open-preview", _0x14b1b2),
    update: (_0x2b41a8) =>
      electron.ipcRenderer.invoke("overlay:update-preview", _0x2b41a8),
    close: () => electron.ipcRenderer.invoke("overlay:close-preview"),
    onOpacity: (_0x3fc1e0) => {
      const _0x3da121 = (_0x41fb11, _0x440bdf) => _0x3fc1e0(_0x440bdf);
      electron.ipcRenderer.on("preview:opacity", _0x3da121);
      return () =>
        electron.ipcRenderer.removeListener("preview:opacity", _0x3da121);
    },
  },
  getDesktopSources: () => electron.ipcRenderer.invoke("desktop:get-sources"),
  shareDetect: {
    onStatus: (_0x1e58a6) => {
      const _0x229a91 = (_0x4b0ac4, _0x3b17cc) => _0x1e58a6(_0x3b17cc);
      electron.ipcRenderer.on("share-detect:status", _0x229a91);
      return () =>
        electron.ipcRenderer.removeListener("share-detect:status", _0x229a91);
    },
  },
  survey: {
    check: () => electron.ipcRenderer.invoke("survey:check"),
    submit: (_0x329bd9) =>
      electron.ipcRenderer.invoke("survey:submit", _0x329bd9),
  },
  relay: {
    start: () => electron.ipcRenderer.invoke("relay:start"),
    stop: () => electron.ipcRenderer.invoke("relay:stop"),
    status: () => electron.ipcRenderer.invoke("relay:status"),
    onSessionGone: (_0x5e366f) => {
      const _0x4af507 = (_0x20e15d, _0x3d2415) => _0x5e366f(_0x3d2415 || {});
      electron.ipcRenderer.on("relay:session-gone", _0x4af507);
      return () =>
        electron.ipcRenderer.removeListener("relay:session-gone", _0x4af507);
    },
  },
  update: {
    onForceUpdate: (_0x5cd561) => {
      const _0x184e8f = (_0x1f2560, _0x2d317c) => _0x5cd561(_0x2d317c);
      electron.ipcRenderer.on("update:force", _0x184e8f);
      return () =>
        electron.ipcRenderer.removeListener("update:force", _0x184e8f);
    },
    onReady: (_0x7df95d) => {
      const _0x32dfb9 = (_0x52f5e8, _0x3345ec) => _0x7df95d(_0x3345ec);
      electron.ipcRenderer.on("update:ready", _0x32dfb9);
      return () =>
        electron.ipcRenderer.removeListener("update:ready", _0x32dfb9);
    },
    onGate: (_0x1cbf70) => {
      const _0x1b3303 = (_0x337f0c, _0x149eaf) => _0x1cbf70(_0x149eaf);
      electron.ipcRenderer.on("update:gate", _0x1b3303);
      return () =>
        electron.ipcRenderer.removeListener("update:gate", _0x1b3303);
    },
    install: () => electron.ipcRenderer.invoke("update:install"),
    check: () => electron.ipcRenderer.invoke("update:check"),
  },
  agent: {
    resolve: (_0x48e7fd) =>
      electron.ipcRenderer.invoke("agent:resolve", _0x48e7fd),
    execute: (_0x5430e5) =>
      electron.ipcRenderer.invoke("agent:execute", _0x5430e5),
    listTools: () => electron.ipcRenderer.invoke("agent:list-tools"),
    onOpenSettings: (_0x387435) => {
      const _0x1f7fa0 = () => _0x387435();
      electron.ipcRenderer.on("agent:open-settings", _0x1f7fa0);
      return () =>
        electron.ipcRenderer.removeListener("agent:open-settings", _0x1f7fa0);
    },
  },
  gaze: {
    isSupported: () => electron.ipcRenderer.invoke("gaze:is-supported"),
    getStatus: () => electron.ipcRenderer.invoke("gaze:get-status"),
    setEnabled: (_0x253504) =>
      electron.ipcRenderer.invoke("gaze:set-enabled", _0x253504),
    setStrength: (_0x4c7e83) =>
      electron.ipcRenderer.invoke("gaze:set-strength", _0x4c7e83),
    openSystemSettings: () =>
      electron.ipcRenderer.invoke("gaze:open-system-settings"),
    onAutoActivated: (_0x36882d) => {
      const _0x244c12 = (_0x9e3a41, _0xaa8d4a) => _0x36882d(_0xaa8d4a);
      electron.ipcRenderer.on("gaze:auto-activated", _0x244c12);
      return () =>
        electron.ipcRenderer.removeListener("gaze:auto-activated", _0x244c12);
    },
  },
  speaker: {
    getStatus: () => electron.ipcRenderer.invoke("speaker:get-status"),
    setEnabled: (_0x6b5226) =>
      electron.ipcRenderer.invoke("audio:toggle-speaker-sep", _0x6b5226),
    enrollBegin: () => electron.ipcRenderer.invoke("speaker:enroll-begin"),
    enrollChunk: (_0xe16e04) =>
      electron.ipcRenderer.send("speaker:enroll-chunk", _0xe16e04),
    enrollFinish: () => electron.ipcRenderer.invoke("speaker:enroll-finish"),
    enrollCancel: () => electron.ipcRenderer.invoke("speaker:enroll-cancel"),
    deleteEnrollment: () => electron.ipcRenderer.invoke("speaker:delete"),
    requestEnroll: () => electron.ipcRenderer.send("speaker:request-enroll"),
    onStatus: (_0x33c31e) => {
      const _0x28a6d1 = (_0x1182eb, _0x264e10) => _0x33c31e(_0x264e10);
      electron.ipcRenderer.on("speaker:status", _0x28a6d1);
      return () =>
        electron.ipcRenderer.removeListener("speaker:status", _0x28a6d1);
    },
    onEnrollProgress: (_0x2f90b2) => {
      const _0x38bacb = (_0x1f7d05, _0x37e4fe) => _0x2f90b2(_0x37e4fe);
      electron.ipcRenderer.on("speaker:enroll-progress", _0x38bacb);
      return () =>
        electron.ipcRenderer.removeListener(
          "speaker:enroll-progress",
          _0x38bacb,
        );
    },
    onOpenEnroll: (_0x3d42ff) => {
      const _0x4fad94 = () => _0x3d42ff();
      electron.ipcRenderer.on("speaker:open-enroll", _0x4fad94);
      return () =>
        electron.ipcRenderer.removeListener("speaker:open-enroll", _0x4fad94);
    },
    getRoster: () => electron.ipcRenderer.invoke("speaker:get-roster"),
    setRule: (_0x7147f0, _0x3df2fe) =>
      electron.ipcRenderer.invoke("speaker:set-rule", _0x7147f0, _0x3df2fe),
    resetRules: () => electron.ipcRenderer.invoke("speaker:reset-rules"),
    setStrict: (_0x51c38f) =>
      electron.ipcRenderer.invoke("speaker:set-strict", _0x51c38f),
    onRoster: (_0x14053e) => {
      const _0x406f93 = (_0x149321, _0x58dd1e) => _0x14053e(_0x58dd1e);
      electron.ipcRenderer.on("speaker:roster", _0x406f93);
      return () =>
        electron.ipcRenderer.removeListener("speaker:roster", _0x406f93);
    },
    onLine: (_0x2d0258) => {
      const _0x34c3a3 = (_0x4f4663, _0x8db63d) => _0x2d0258(_0x8db63d);
      electron.ipcRenderer.on("speaker:line", _0x34c3a3);
      return () =>
        electron.ipcRenderer.removeListener("speaker:line", _0x34c3a3);
    },
    onRelabel: (_0x23df18) => {
      const _0x2a6867 = (_0x549e98, _0x58ff30) => _0x23df18(_0x58ff30);
      electron.ipcRenderer.on("speaker:relabel", _0x2a6867);
      return () =>
        electron.ipcRenderer.removeListener("speaker:relabel", _0x2a6867);
    },
    onAnswerSource: (_0x2b4c37) => {
      const _0x156bee = (_0x58cecb, _0x3ae213) => _0x2b4c37(_0x3ae213);
      electron.ipcRenderer.on("speaker:answer-source", _0x156bee);
      return () =>
        electron.ipcRenderer.removeListener("speaker:answer-source", _0x156bee);
    },
    onToast: (_0x306cce) => {
      const _0x4b072d = (_0x13947a, _0x273e9a) => _0x306cce(_0x273e9a);
      electron.ipcRenderer.on("speaker:toast", _0x4b072d);
      return () =>
        electron.ipcRenderer.removeListener("speaker:toast", _0x4b072d);
    },
    onNotice: (_0x56659d) => {
      const _0x28351a = (_0x17807c, _0xe5f1fb) => _0x56659d(_0xe5f1fb);
      electron.ipcRenderer.on("speaker:notice", _0x28351a);
      return () =>
        electron.ipcRenderer.removeListener("speaker:notice", _0x28351a);
    },
  },
  localAsr: {
    getStatus: () => electron.ipcRenderer.invoke("local-asr:get-status"),
    setEnabled: (_0x53f176) =>
      electron.ipcRenderer.invoke("local-asr:set-enabled", _0x53f176),
    retry: () => electron.ipcRenderer.invoke("local-asr:retry"),
    onStatus: (_0x28d24b) => {
      const _0x43a3eb = (_0x2bc4e6, _0x247ada) => _0x28d24b(_0x247ada);
      electron.ipcRenderer.on("local-asr:status", _0x43a3eb);
      return () =>
        electron.ipcRenderer.removeListener("local-asr:status", _0x43a3eb);
    },
  },
  analytics: {
    event: (_0x4f0920, _0x5e765f) =>
      electron.ipcRenderer.send("analytics:event", _0x4f0920, _0x5e765f),
  },
  platform: process.platform,
  isMAS: process.mas === true,
  menuBarOnly: () => electron.ipcRenderer.invoke("app:menu-bar-only"),
  appLocation: {
    get: () => electron.ipcRenderer.invoke("app:location"),
    move: (_0x41b2f7) =>
      electron.ipcRenderer.invoke("app:move-to-applications", {
        replace: _0x41b2f7?.replace === true,
      }),
  },
  dupInstall: {
    get: () => electron.ipcRenderer.invoke("app:dup-install"),
    dismiss: (_0x51de87) =>
      electron.ipcRenderer.invoke("app:dup-install-dismiss", _0x51de87),
    uninstall: (_0x453fa3) =>
      electron.ipcRenderer.invoke("app:dup-install-uninstall", _0x453fa3),
    open: (_0x1b443c) =>
      electron.ipcRenderer.invoke("app:dup-install-open", _0x1b443c),
  },
};
electron.contextBridge.exposeInMainWorld("electronAPI", electronAPI);
