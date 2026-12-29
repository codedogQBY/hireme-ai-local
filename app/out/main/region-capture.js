"use strict";

Object.defineProperty(exports, Symbol.toStringTag, {
  value: "Module"
});
const electron = require("electron");
const index = require("./index.js");
const SOURCES_TIMEOUT_MS = 10000;
const PICKER_LOAD_TIMEOUT_MS = 10000;
const SELECTION_TIMEOUT_MS = 120000;
const CANCELLED = {
  kind: "cancelled"
};
let selecting = false;
let shownPicker = null;
let cancelRunning = null;
function focusRunningRegionSelection() {
  if (!selecting) {
    return false;
  }
  if (shownPicker && !shownPicker.isDestroyed()) {
    showPicker(shownPicker);
  }
  return true;
}
function cancelRegionSelection() {
  if (!selecting) {
    return false;
  }
  cancelRunning?.();
  return true;
}
async function captureRegion() {
  if (selecting) {
    focusRunningRegionSelection();
    return {
      kind: "busy"
    };
  }
  selecting = true;
  try {
    if (true) {
      return await selectRegion();
    } else {
      const _0x6f7ab3 = [_0x5cc4a1.x, _0x78714e.y, _0x33641d.w, _0x38ed93.h, _0x6427.vw, _0x5f03ea.vh];
      if (_0x6f7ab3.some(_0xe20e21 => typeof _0xe20e21 !== "number" || !_0x127a82.isFinite(_0xe20e21)) || _0x28ee1a.vw <= 0 || _0x39a386.vh <= 0) {
        throw new _0x41ca82("Malformed region selection");
      }
      const {
        width: _0x1d3d5d,
        height: _0x12efc5
      } = _0x39a9ab.getSize();
      const _0x416a23 = _0x1d3d5d / _0x299575.vw;
      const _0x9ac926 = _0x12efc5 / _0x3d145f.vh;
      const _0xbeab72 = (_0x4cf79b, _0xc182e6) => _0x4f2baf.min(_0x5a1a8f.max(_0x4cf79b, 0), _0xc182e6);
      const _0x1c6b8a = _0xbeab72(_0x46908c.round(_0x50ffa9.x * _0x416a23), _0x1d3d5d);
      const _0x13889e = _0xbeab72(_0x5e5e82.round(_0x246d7c.y * _0x9ac926), _0x12efc5);
      const _0xd33880 = _0xbeab72(_0x5aa402.round((_0x1be9c6.x + _0x306159.w) * _0x416a23), _0x1d3d5d);
      const _0x1d8910 = _0xbeab72(_0x1ee4bb.round((_0x307841.y + _0x324e70.h) * _0x9ac926), _0x12efc5);
      if (_0xd33880 - _0x1c6b8a < 1 || _0x1d8910 - _0x13889e < 1) {
        return _0xd707f;
      }
      return {
        kind: "image",
        image: _0x2d6b5a.crop({
          x: _0x1c6b8a,
          y: _0x13889e,
          width: _0xd33880 - _0x1c6b8a,
          height: _0x1d8910 - _0x13889e
        })
      };
    }
  } finally {
    selecting = false;
    shownPicker = null;
    cancelRunning = null;
  }
}
function physicalSize(_0x4464f1) {
  return {
    width: Math.round(_0x4464f1.bounds.width * _0x4464f1.scaleFactor),
    height: Math.round(_0x4464f1.bounds.height * _0x4464f1.scaleFactor)
  };
}
function sameShape(_0x16a79c, _0x1785e6) {
  if (!_0x16a79c.width || !_0x16a79c.height || !_0x1785e6.width || !_0x1785e6.height) {
    return false;
  }
  const _0x512ccc = _0x16a79c.width / _0x16a79c.height;
  const _0x12e727 = _0x1785e6.width / _0x1785e6.height;
  return Math.abs(_0x512ccc - _0x12e727) / _0x12e727 < 0.01;
}
function pickSource(_0x59900a, _0x4b62f9, _0xa66d78) {
  const _0x1a411a = _0x59900a.find(_0x4c5a5d => _0x4c5a5d.display_id === String(_0x4b62f9.id));
  if (_0x1a411a) {
    return _0x1a411a;
  }
  const _0x5c6d68 = new Set(_0xa66d78.filter(_0x45b31f => _0x45b31f.id !== _0x4b62f9.id).map(_0x2f6620 => String(_0x2f6620.id)));
  const _0xf89004 = _0x59900a.filter(_0x1e56d5 => !_0x5c6d68.has(_0x1e56d5.display_id));
  if (_0xf89004.length === 1) {
    return _0xf89004[0];
  }
  const _0x40a79e = _0xf89004.filter(_0x2d0c4f => sameShape(_0x2d0c4f.thumbnail.getSize(), _0x4b62f9.bounds));
  if (_0x40a79e.length === 1) {
    return _0x40a79e[0];
  } else {
    return null;
  }
}
function withTimeout(_0x10a16e, _0x145a3c, _0x22a028) {
  return new Promise((_0x2bb6cd, _0x113456) => {
    const _0x1b0630 = setTimeout(() => _0x2bb6cd(_0x22a028), _0x145a3c);
    _0x10a16e.then(_0x4e71e5 => {
      clearTimeout(_0x1b0630);
      _0x2bb6cd(_0x4e71e5);
    }, _0x4dc57c => {
      clearTimeout(_0x1b0630);
      _0x113456(_0x4dc57c);
    });
  });
}
function showPicker(_0x2c0c2a) {
  _0x2c0c2a.show();
  _0x2c0c2a.moveTop();
  _0x2c0c2a.focus();
  if (process.mas === true) {
    return;
  }
  if (process.platform === "win32") {
    _0x2c0c2a.setContentProtection(true);
    index.protectAfterShow(_0x2c0c2a);
  } else if (process.platform === "darwin") {
    index.applyMacStealthToAllWindows().catch(() => {});
    setTimeout(() => {
      index.applyMacStealthToAllWindows().catch(() => {});
    }, 300);
  }
}
function cropSelection(_0x33ee55, _0x52616d) {
  const _0x35a16e = [_0x52616d.x, _0x52616d.y, _0x52616d.w, _0x52616d.h, _0x52616d.vw, _0x52616d.vh];
  if (_0x35a16e.some(_0x30816f => typeof _0x30816f !== "number" || !Number.isFinite(_0x30816f)) || _0x52616d.vw <= 0 || _0x52616d.vh <= 0) {
    throw new Error("Malformed region selection");
  }
  const {
    width: _0x3b0009,
    height: _0x4839a6
  } = _0x33ee55.getSize();
  const _0x1204a8 = _0x3b0009 / _0x52616d.vw;
  const _0x19d997 = _0x4839a6 / _0x52616d.vh;
  const _0x35f7a7 = (_0x317399, _0x45276e) => Math.min(Math.max(_0x317399, 0), _0x45276e);
  const _0x407f15 = _0x35f7a7(Math.round(_0x52616d.x * _0x1204a8), _0x3b0009);
  const _0x275ae9 = _0x35f7a7(Math.round(_0x52616d.y * _0x19d997), _0x4839a6);
  const _0x8293ca = _0x35f7a7(Math.round((_0x52616d.x + _0x52616d.w) * _0x1204a8), _0x3b0009);
  const _0x515cd8 = _0x35f7a7(Math.round((_0x52616d.y + _0x52616d.h) * _0x19d997), _0x4839a6);
  if (_0x8293ca - _0x407f15 < 1 || _0x515cd8 - _0x275ae9 < 1) {
    return CANCELLED;
  }
  return {
    kind: "image",
    image: _0x33ee55.crop({
      x: _0x407f15,
      y: _0x275ae9,
      width: _0x8293ca - _0x407f15,
      height: _0x515cd8 - _0x275ae9
    })
  };
}
async function selectRegion() {
  if (process.platform === "win32" && !index.isFullStealthSupported()) {
    return {
      kind: "unavailable",
      reason: "WDA_EXCLUDEFROMCAPTURE unsupported (Windows build < 19041)"
    };
  }
  const _0x11c8b4 = electron.screen.getDisplayNearestPoint(electron.screen.getCursorScreenPoint());
  const _0x285d49 = _0x11c8b4.id;
  let _0x574795 = () => {};
  const _0x193e14 = new Promise(_0x5cc15b => {
    _0x574795 = () => _0x5cc15b("cancelled");
  });
  cancelRunning = _0x574795;
  const _0x5b2f18 = await Promise.race([withTimeout(electron.desktopCapturer.getSources({
    types: ["screen"],
    thumbnailSize: physicalSize(_0x11c8b4)
  }), SOURCES_TIMEOUT_MS, null), _0x193e14]);
  if (_0x5b2f18 === "cancelled") {
    return CANCELLED;
  }
  if (_0x5b2f18 === null) {
    return {
      kind: "unavailable",
      reason: "screen sources did not arrive in " + SOURCES_TIMEOUT_MS + " ms"
    };
  }
  if (_0x5b2f18.length === 0) {
    return {
      kind: "unavailable",
      reason: "no screen sources"
    };
  }
  const _0x4e05df = electron.screen.getAllDisplays();
  const _0x398f9b = _0x4e05df.find(_0x3eca72 => _0x3eca72.id === _0x285d49);
  if (!_0x398f9b) {
    return CANCELLED;
  }
  const _0x180808 = pickSource(_0x5b2f18, _0x398f9b, _0x4e05df);
  if (!_0x180808) {
    const _0x507bba = _0x5b2f18.map(_0x2f161a => JSON.stringify(_0x2f161a.display_id)).join(",");
    return {
      kind: "unavailable",
      reason: "no source for display " + _0x398f9b.id + " (" + _0x4e05df.length + " displays, sources " + _0x507bba + ")"
    };
  }
  const _0x5a0de0 = _0x180808.thumbnail;
  if (_0x5a0de0.isEmpty()) {
    return {
      kind: "unavailable",
      reason: "empty screenshot of display " + _0x398f9b.id
    };
  }
  const _0x3d6216 = process.platform === "darwin";
  const _0x13ed3d = new electron.BrowserWindow({
    x: _0x398f9b.bounds.x,
    y: _0x398f9b.bounds.y,
    width: _0x398f9b.bounds.width,
    height: _0x398f9b.bounds.height,
    type: process.platform === "win32" ? "toolbar" : undefined,
    show: false,
    fullscreen: !_0x3d6216,
    fullscreenable: !_0x3d6216,
    enableLargerThanScreen: _0x3d6216,
    frame: false,
    transparent: false,
    backgroundColor: "#000000",
    hasShadow: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    movable: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  try {
    _0x13ed3d.setContentProtection(true);
    if (process.platform === "win32") {
      _0x13ed3d.setOpacity(0.99);
      index.applyExcludeFromCapture(_0x13ed3d);
    }
    _0x13ed3d.setAlwaysOnTop(true, "screen-saver");
    if (_0x3d6216) {
      _0x13ed3d.setVisibleOnAllWorkspaces(true, {
        visibleOnFullScreen: true
      });
    }
    const _0xd0a344 = "<!DOCTYPE html>\n<html>\n<head>\n<style>\n* { margin: 0; padding: 0; box-sizing: border-box; }\nbody {\n  /* the system cursor shows in a screen share although the picker does not: the plain arrow there, never a\n     screenshot-tool cursor (the 9/3 resize-cursor lesson); the selection rectangle shows the drag */\n  cursor: default;\n  overflow: hidden;\n  background: #000;\n  user-select: none;\n  -webkit-user-select: none;\n}\n#bg {\n  position: fixed;\n  top: 0; left: 0;\n  width: 100vw; height: 100vh;\n  /* fills the viewport exactly: the selection maps onto the screenshot by the viewport size */\n  object-fit: fill;\n}\n#selection {\n  position: fixed;\n  border: 2px solid #3b82f6;\n  background: transparent;\n  display: none;\n  z-index: 10;\n  pointer-events: none;\n}\n#selection-clear {\n  position: fixed;\n  top: 0; left: 0;\n  z-index: 5;\n  pointer-events: none;\n}\n#hint {\n  position: fixed;\n  bottom: 40px;\n  left: 50%;\n  transform: translateX(-50%);\n  color: white;\n  font-size: 14px;\n  font-family: system-ui;\n  background: rgba(0,0,0,0.7);\n  padding: 8px 20px;\n  border-radius: 8px;\n  z-index: 20;\n}\n</style>\n</head>\n<body>\n<img id=\"bg\" />\n<canvas id=\"selection-clear\"></canvas>\n<div id=\"selection\"></div>\n<div id=\"hint\">拖拽选择区域，松开后截取 · ESC 取消</div>\n<script>\nconst bg = document.getElementById('bg');\nconst sel = document.getElementById('selection');\nconst canvas = document.getElementById('selection-clear');\nconst ctx = canvas.getContext('2d');\nlet startX, startY, dragging = false;\n\n// The screenshot arrives from the main process after the page loaded (too large for a data: URL).\nfunction setShot(url) {\n  bg.src = url;\n  return bg.decode().catch(() => {});\n}\n\ncanvas.width = window.innerWidth;\ncanvas.height = window.innerHeight;\ncanvas.style.width = window.innerWidth + 'px';\ncanvas.style.height = window.innerHeight + 'px';\n\nfunction drawOverlay(x, y, w, h) {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';\n  ctx.fillRect(0, 0, canvas.width, canvas.height);\n  if (w > 0 && h > 0) {\n    ctx.clearRect(x, y, w, h);\n  }\n}\ndrawOverlay(0, 0, 0, 0);\n\ndocument.addEventListener('mousedown', (e) => {\n  startX = e.clientX;\n  startY = e.clientY;\n  dragging = true;\n  sel.style.display = 'block';\n});\n\ndocument.addEventListener('mousemove', (e) => {\n  if (!dragging) return;\n  const x = Math.min(startX, e.clientX);\n  const y = Math.min(startY, e.clientY);\n  const w = Math.abs(e.clientX - startX);\n  const h = Math.abs(e.clientY - startY);\n  sel.style.left = x + 'px';\n  sel.style.top = y + 'px';\n  sel.style.width = w + 'px';\n  sel.style.height = h + 'px';\n  drawOverlay(x, y, w, h);\n});\n\ndocument.addEventListener('mouseup', (e) => {\n  if (!dragging) return;\n  dragging = false;\n  const x = Math.min(startX, e.clientX);\n  const y = Math.min(startY, e.clientY);\n  const w = Math.abs(e.clientX - startX);\n  const h = Math.abs(e.clientY - startY);\n  if (w > 20 && h > 20) {\n    // To the main process through the title (no preload): CSS px plus the viewport the screenshot fills\n    document.title = 'REGION:' + JSON.stringify({ x, y, w, h, vw: window.innerWidth, vh: window.innerHeight });\n  } else {\n    document.title = 'REGION_CANCEL';\n  }\n});\n\ndocument.addEventListener('keydown', (e) => {\n  if (e.key === 'Escape') {\n    document.title = 'REGION_CANCEL';\n  }\n});\n</script>\n</body>\n</html>";
    return await new Promise((_0x92ff47, _0x5a6c61) => {
      let _0xd5b36 = false;
      const _0x5b580b = [];
      const _0x36af95 = (_0x4a9f63, _0x197678) => {
        if (_0x197678.id === _0x285d49) {
          _0x39c29a(CANCELLED);
        }
      };
      const _0x21aacb = (_0x5a7ce4, _0x152833, _0x53661d) => {
        if (_0x152833.id === _0x285d49 && (_0x53661d.includes("bounds") || _0x53661d.includes("scaleFactor"))) {
          _0x39c29a(CANCELLED);
        }
      };
      function _0x39c29a(_0x2e27ea) {
        if (_0xd5b36) {
          return;
        }
        _0xd5b36 = true;
        _0x5b580b.forEach(_0x4c4585 => clearTimeout(_0x4c4585));
        electron.screen.removeListener("display-removed", _0x36af95);
        electron.screen.removeListener("display-metrics-changed", _0x21aacb);
        if (_0x2e27ea instanceof Error) {
          _0x5a6c61(_0x2e27ea);
        } else {
          _0x92ff47(_0x2e27ea);
        }
      }
      const _0x5ba5e1 = _0x191a7e => _0x39c29a(_0x191a7e instanceof Error ? _0x191a7e : new Error(String(_0x191a7e)));
      cancelRunning = () => _0x39c29a(CANCELLED);
      electron.screen.on("display-removed", _0x36af95);
      electron.screen.on("display-metrics-changed", _0x21aacb);
      _0x13ed3d.once("closed", () => _0x39c29a(CANCELLED));
      _0x13ed3d.once("hide", () => _0x39c29a(CANCELLED));
      _0x13ed3d.once("minimize", () => _0x39c29a(CANCELLED));
      _0x13ed3d.webContents.once("unresponsive", () => _0x39c29a(CANCELLED));
      _0x13ed3d.webContents.once("render-process-gone", (_0x79a571, _0x3ff0e0) => {
        _0x5ba5e1(new Error("Region picker renderer exited: " + _0x3ff0e0.reason));
      });
      _0x13ed3d.webContents.on("page-title-updated", (_0x39f840, _0x588064) => {
        if (_0x588064 === "REGION_CANCEL") {
          _0x39c29a(CANCELLED);
        } else if (_0x588064.startsWith("REGION:")) {
          try {
            _0x39c29a(cropSelection(_0x5a0de0, JSON.parse(_0x588064.slice("REGION:".length))));
          } catch (_0x454157) {
            _0x5ba5e1(_0x454157);
          }
        }
      });
      const _0x4bfcab = setTimeout(() => _0x39c29a({
        kind: "unavailable",
        reason: "picker did not load in " + PICKER_LOAD_TIMEOUT_MS + " ms"
      }), PICKER_LOAD_TIMEOUT_MS);
      _0x5b580b.push(_0x4bfcab);
      const _0x4070b6 = "data:image/jpeg;base64," + _0x5a0de0.toJPEG(90).toString("base64");
      _0x13ed3d.loadURL("data:text/html;charset=utf-8," + encodeURIComponent(_0xd0a344)).then(() => {
        if (_0xd5b36) {
          return undefined;
        }
        return _0x13ed3d.webContents.executeJavaScript("setShot(" + JSON.stringify(_0x4070b6) + ")");
      }).then(() => {
        if (_0xd5b36 || _0x13ed3d.isDestroyed()) {
          return;
        }
        clearTimeout(_0x4bfcab);
        shownPicker = _0x13ed3d;
        showPicker(_0x13ed3d);
        _0x5b580b.push(setTimeout(() => _0x39c29a(CANCELLED), SELECTION_TIMEOUT_MS));
      }).catch(_0x5ba5e1);
    });
  } finally {
    if (!_0x13ed3d.isDestroyed()) {
      _0x13ed3d.destroy();
    }
  }
}
exports.PICKER_LOAD_TIMEOUT_MS = PICKER_LOAD_TIMEOUT_MS;
exports.SELECTION_TIMEOUT_MS = SELECTION_TIMEOUT_MS;
exports.SOURCES_TIMEOUT_MS = SOURCES_TIMEOUT_MS;
exports.cancelRegionSelection = cancelRegionSelection;
exports.captureRegion = captureRegion;
exports.focusRunningRegionSelection = focusRunningRegionSelection;
exports.pickSource = pickSource;