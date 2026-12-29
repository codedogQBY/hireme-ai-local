let objcLoaded = false;
let objc_msgSend_ptr = null;
let objc_msgSend_ret_ulong = null;
let objc_msgSend_set_ulong = null;
let objc_getClass_fn = null;
let sel_registerName_fn = null;
async function initObjC() {
  if (objcLoaded) {
    return true;
  }
  try {
    const _0x5c8db4 = await import("koffi");
    const _0x367fde = _0x5c8db4.default || _0x5c8db4;
    const _0x5a65fd = _0x367fde.load("/usr/lib/libobjc.A.dylib");
    const _0x40404b = _0x367fde.load("/usr/lib/libobjc.A.dylib");
    const _0x29cb75 = _0x367fde.load("/usr/lib/libobjc.A.dylib");
    objc_getClass_fn = _0x5a65fd.func("void* objc_getClass(str)");
    sel_registerName_fn = _0x5a65fd.func("void* sel_registerName(str)");
    objc_msgSend_ptr = _0x5a65fd.func("void* objc_msgSend(void*, void*)");
    objc_msgSend_ret_ulong = _0x40404b.func(
      "unsigned long objc_msgSend(void*, void*)",
    );
    objc_msgSend_set_ulong = _0x29cb75.func(
      "void objc_msgSend(void*, void*, unsigned long)",
    );
    objcLoaded = true;
    console.log("[MacStealth] ObjC runtime initialized");
    return true;
  } catch (_0x5bb292) {
    console.error("[MacStealth] ObjC init failed:", _0x5bb292.message);
    return false;
  }
}
export async function applyNonActivatingPanel(_0x21bdd6) {
  if (process.platform !== "darwin") {
    return false;
  }
  const _0x9317d8 = await initObjC();
  if (!_0x9317d8) {
    return false;
  }
  try {
    const _0x5ca0f7 = await import("koffi");
    const _0x1f93f1 = _0x5ca0f7.default || _0x5ca0f7;
    const _0x1df455 = _0x21bdd6.getNativeWindowHandle();
    const _0x38f03c = _0x1f93f1.decode(_0x1df455, "void*");
    const _0x5c1814 = objc_msgSend_ptr(
      _0x38f03c,
      sel_registerName_fn("window"),
    );
    if (!_0x5c1814) {
      console.error("[MacStealth] Failed to get NSWindow from view");
      return false;
    }
    const _0x148c21 = objc_msgSend_ret_ulong(
      _0x5c1814,
      sel_registerName_fn("styleMask"),
    );
    console.log("[MacStealth] Current styleMask: " + _0x148c21);
    const _0x219dfc = 128;
    if (_0x148c21 & _0x219dfc) {
      console.log("[MacStealth] NonActivatingPanel already set");
      return true;
    }
    const _0x5828eb = _0x148c21 | _0x219dfc;
    objc_msgSend_set_ulong(
      _0x5c1814,
      sel_registerName_fn("setStyleMask:"),
      _0x5828eb,
    );
    const _0x1db106 = objc_msgSend_ret_ulong(
      _0x5c1814,
      sel_registerName_fn("styleMask"),
    );
    const _0x3f195e = (_0x1db106 & _0x219dfc) !== 0;
    console.log(
      "[MacStealth] NonActivatingPanel: " +
        _0x148c21 +
        " → " +
        _0x1db106 +
        ", success: " +
        _0x3f195e,
    );
    return _0x3f195e;
  } catch (_0x166d7f) {
    console.error(
      "[MacStealth] applyNonActivatingPanel failed:",
      _0x166d7f.message,
    );
    return false;
  }
}
