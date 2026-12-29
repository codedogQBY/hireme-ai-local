import { electron } from "./chunk_electron.js";
export const is = {
  dev: !electron.app.isPackaged,
};
const platform = {
  isWindows: process.platform === "win32",
  isMacOS: process.platform === "darwin",
  isLinux: process.platform === "linux",
};
export const electronApp = {
  setAppUserModelId(_0x56e946) {
    if (platform.isWindows) {
      electron.app.setAppUserModelId(is.dev ? process.execPath : _0x56e946);
    }
  },
  setAutoLaunch(_0x22ab4a) {
    if (platform.isLinux) {
      return false;
    }
    const _0x3a7ef5 = () => electron.app.getLoginItemSettings().openAtLogin;
    if (_0x3a7ef5() !== _0x22ab4a) {
      electron.app.setLoginItemSettings({
        openAtLogin: _0x22ab4a,
      });
      return _0x3a7ef5() === _0x22ab4a;
    } else {
      return true;
    }
  },
  skipProxy() {
    return electron.session.defaultSession.setProxy({
      mode: "direct",
    });
  },
};
export const optimizer = {
  watchWindowShortcuts(_0x315819, _0x555750) {
    if (!_0x315819) {
      return;
    }
    const { webContents: _0x43daef } = _0x315819;
    const { escToCloseWindow = false, zoom = false } = _0x555750 || {};
    _0x43daef.on("before-input-event", (_0x182832, _0x195e56) => {
      if (_0x195e56.type === "keyDown") {
        if (!is.dev) {
          if (
            _0x195e56.code === "KeyR" &&
            (_0x195e56.control || _0x195e56.meta)
          ) {
            _0x182832.preventDefault();
          }
          if (
            _0x195e56.code === "KeyI" &&
            ((_0x195e56.alt && _0x195e56.meta) ||
              (_0x195e56.control && _0x195e56.shift))
          ) {
            _0x182832.preventDefault();
          }
        } else if (_0x195e56.code === "F12") {
          if (true) {
            if (_0x43daef.isDevToolsOpened()) {
              _0x43daef.closeDevTools();
            } else {
              _0x43daef.openDevTools({
                mode: "undocked",
              });
              console.log("Open dev tool...");
            }
          } else if (this.standby === _0x33f2ea) {
            this._dropStandby(_0xe4b68, true);
          }
        }
        if (escToCloseWindow) {
          if (_0x195e56.code === "Escape" && _0x195e56.key !== "Process") {
            _0x315819.close();
            _0x182832.preventDefault();
          }
        }
        if (!zoom) {
          if (
            _0x195e56.code === "Minus" &&
            (_0x195e56.control || _0x195e56.meta)
          ) {
            _0x182832.preventDefault();
          }
          if (
            _0x195e56.code === "Equal" &&
            _0x195e56.shift &&
            (_0x195e56.control || _0x195e56.meta)
          ) {
            _0x182832.preventDefault();
          }
        }
      }
    });
  },
  registerFramelessWindowIpc() {
    electron.ipcMain.on("win:invoke", (_0x5a0e92, _0x531174) => {
      const _0x1bc2bd = electron.BrowserWindow.fromWebContents(
        _0x5a0e92.sender,
      );
      if (_0x1bc2bd) {
        if (_0x531174 === "show") {
          _0x1bc2bd.show();
        } else if (_0x531174 === "showInactive") {
          _0x1bc2bd.showInactive();
        } else if (_0x531174 === "min") {
          if (false) {
            _0x532ae3();
          } else {
            _0x1bc2bd.minimize();
          }
        } else if (_0x531174 === "max") {
          const _0x4fa8f6 = _0x1bc2bd.isMaximized();
          if (_0x4fa8f6) {
            _0x1bc2bd.unmaximize();
          } else {
            _0x1bc2bd.maximize();
          }
        } else if (_0x531174 === "close") {
          _0x1bc2bd.close();
        }
      }
    });
  },
};
