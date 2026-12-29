"use strict";

const electron = require("electron");
const orphanBackstop = require("./orphan-backstop.js");
orphanBackstop.startOrphanBackstop();
electron.contextBridge.exposeInMainWorld("hmHost", {
  sendPcm: (_0x554d06, _0x58b39f) => electron.ipcRenderer.send("capture-host:pcm", _0x554d06, _0x58b39f),
  sendMicPcm: (_0x593631, _0x44e7f6) => electron.ipcRenderer.send("capture-host:mic-pcm", _0x593631, _0x44e7f6),
  event: (_0x1269fc, _0x3f350c) => electron.ipcRenderer.send("capture-host:event", _0x1269fc, _0x3f350c)
});