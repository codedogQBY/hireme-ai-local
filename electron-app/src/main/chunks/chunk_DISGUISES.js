import { electron } from "./chunk_electron.js";
const DISGUISES = {
  default: {
    appName: "HireMe AI",
    processTitle: "HireMe AI",
    aumid: "com.hireme.ai.desktop",
  },
  cmd: {
    appName: "Command Prompt",
    processTitle: "Command Prompt ",
    aumid: "com.hireme.ai.disguise.cmd",
  },
  notes: {
    appName: "Notes",
    processTitle: "Notes ",
    aumid: "com.hireme.ai.disguise.notes",
  },
};
let originalAppName = "";
let titleAssertInterval = null;
export function applyDisguise(_0x98e453) {
  const _0x5effeb = DISGUISES[_0x98e453] || DISGUISES.default;
  if (!originalAppName) {
    originalAppName = electron.app.getName();
  }
  electron.app.setName(_0x5effeb.appName);
  process.title = _0x5effeb.processTitle;
  if (process.platform === "win32") {
    try {
      electron.app.setAppUserModelId(_0x5effeb.aumid);
    } catch {}
  }
  const _0x48a43f = _0x98e453 === "default" ? "" : _0x5effeb.appName;
  for (const _0x982253 of electron.BrowserWindow.getAllWindows()) {
    if (_0x982253.isDestroyed()) {
      continue;
    }
    if (_0x982253.getTitle() === "") {
      continue;
    }
    try {
      _0x982253.setTitle(_0x48a43f);
    } catch {}
  }
  console.log(
    "[Disguise] Applied preset=" +
      _0x98e453 +
      ' appName="' +
      _0x5effeb.appName +
      '" aumid=' +
      _0x5effeb.aumid,
  );
  if (titleAssertInterval) {
    clearInterval(titleAssertInterval);
  }
  if (_0x98e453 !== "default") {
    titleAssertInterval = setInterval(() => {
      if (process.title !== _0x5effeb.processTitle) {
        process.title = _0x5effeb.processTitle;
      }
    }, 2000);
  }
}
export function restoreOriginalIdentity() {
  if (titleAssertInterval) {
    clearInterval(titleAssertInterval);
    titleAssertInterval = null;
  }
  if (originalAppName) {
    electron.app.setName(originalAppName);
  }
}
export function resolveStealthPointer(_0x26b803) {
  if (!_0x26b803.visible) {
    return {
      ignoreMouse: true,
      forward: true,
      focusable: !_0x26b803.antiSwitch,
    };
  }
  if (_0x26b803.antiSwitch) {
    return {
      ignoreMouse: true,
      forward: false,
      focusable: false,
    };
  }
  if (_0x26b803.modalOpen) {
    return {
      ignoreMouse: false,
      forward: false,
      focusable: true,
    };
  }
  if (_0x26b803.clickThrough) {
    return {
      ignoreMouse: true,
      forward: true,
      focusable: true,
    };
  }
  return {
    ignoreMouse: false,
    forward: false,
    focusable: true,
  };
}
export function mouseStateKey(_0x166daa) {
  if (!_0x166daa.ignoreMouse) {
    return "none";
  }
  if (_0x166daa.forward) {
    return "forward";
  } else {
    return "full";
  }
}
