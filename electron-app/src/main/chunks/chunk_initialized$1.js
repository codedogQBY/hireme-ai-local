let initialized$1 = false;
let SLSMainConnectionID = null;
let CGSSetWindowSharingState = null;
let CGWindowListCopyWindowInfo$1 = null;
let CFArrayGetCount$1 = null;
let CFArrayGetValueAtIndex$1 = null;
let CFDictionaryGetValue$1 = null;
let CFNumberGetValue$1 = null;
let CFStringCreateWithCString$1 = null;
let CFRelease$1 = null;
async function initKoffi$1() {
  if (initialized$1) {
    return true;
  }
  try {
    const _0x4d6f24 = await import("koffi");
    const _0xb65694 = _0x4d6f24.default || _0x4d6f24;
    const _0x2c3cf4 = _0xb65694.load(
      "/System/Library/PrivateFrameworks/SkyLight.framework/SkyLight",
    );
    const _0x45b464 = _0xb65694.load(
      "/System/Library/Frameworks/CoreGraphics.framework/CoreGraphics",
    );
    const _0x4cc072 = _0xb65694.load(
      "/System/Library/Frameworks/CoreFoundation.framework/CoreFoundation",
    );
    SLSMainConnectionID = _0x2c3cf4.func("int SLSMainConnectionID()");
    CGSSetWindowSharingState = _0x45b464.func(
      "int CGSSetWindowSharingState(int, int, int)",
    );
    CGWindowListCopyWindowInfo$1 = _0x45b464.func(
      "void* CGWindowListCopyWindowInfo(uint32, uint32)",
    );
    CFArrayGetCount$1 = _0x4cc072.func("long CFArrayGetCount(void*)");
    CFArrayGetValueAtIndex$1 = _0x4cc072.func(
      "void* CFArrayGetValueAtIndex(void*, long)",
    );
    CFDictionaryGetValue$1 = _0x4cc072.func(
      "void* CFDictionaryGetValue(void*, void*)",
    );
    CFNumberGetValue$1 = _0x4cc072.func(
      "bool CFNumberGetValue(void*, int, void*)",
    );
    CFStringCreateWithCString$1 = _0x4cc072.func(
      "void* CFStringCreateWithCString(void*, str, uint32)",
    );
    CFRelease$1 = _0x4cc072.func("void CFRelease(void*)");
    initialized$1 = true;
    return true;
  } catch (_0x24f74f) {
    console.error("[MacStealth] Failed to init koffi:", _0x24f74f.message);
    return false;
  }
}
export async function applyMacStealthToAllWindows() {
  if (process.platform !== "darwin") {
    return 0;
  }
  const _0x4e5be7 = await initKoffi$1();
  if (!_0x4e5be7) {
    return 0;
  }
  const _0x318eb2 = 134217984;
  const _0x17294a = 0;
  const _0xbfb295 = 0;
  const _0x1f48ca = 3;
  try {
    const _0x18edd6 = SLSMainConnectionID();
    const _0x284ae3 = process.pid;
    const _0x2bed80 = CFStringCreateWithCString$1(
      null,
      "kCGWindowOwnerPID",
      _0x318eb2,
    );
    const _0x46d165 = CFStringCreateWithCString$1(
      null,
      "kCGWindowNumber",
      _0x318eb2,
    );
    const _0x59ca0d = CGWindowListCopyWindowInfo$1(_0x17294a, _0xbfb295);
    try {
      if (!_0x59ca0d || !_0x2bed80 || !_0x46d165) {
        console.warn("[MacStealth] CF lookup returned NULL — skipped");
        return 0;
      }
      const _0xeeec0d = CFArrayGetCount$1(_0x59ca0d);
      let _0xeff0d8 = 0;
      const _0x2bfecd = Buffer.alloc(4);
      for (let _0x2de1d0 = 0; _0x2de1d0 < _0xeeec0d; _0x2de1d0++) {
        const _0xcaaff1 = CFArrayGetValueAtIndex$1(_0x59ca0d, _0x2de1d0);
        if (!_0xcaaff1) {
          continue;
        }
        const _0x2beea3 = CFDictionaryGetValue$1(_0xcaaff1, _0x2bed80);
        if (!_0x2beea3) {
          continue;
        }
        CFNumberGetValue$1(_0x2beea3, _0x1f48ca, _0x2bfecd);
        const _0xfede7a = _0x2bfecd.readInt32LE();
        if (_0xfede7a !== _0x284ae3) {
          continue;
        }
        const _0x442118 = CFDictionaryGetValue$1(_0xcaaff1, _0x46d165);
        if (!_0x442118) {
          continue;
        }
        CFNumberGetValue$1(_0x442118, _0x1f48ca, _0x2bfecd);
        const _0x3d150e = _0x2bfecd.readInt32LE();
        const _0x2a91b8 = CGSSetWindowSharingState(_0x18edd6, _0x3d150e, 0);
        console.log(
          "[MacStealth] Window " +
            _0x3d150e +
            ": CGSSetWindowSharingState → " +
            _0x2a91b8,
        );
        _0xeff0d8++;
      }
      console.log(
        "[MacStealth] Applied to " +
          _0xeff0d8 +
          " windows (conn=" +
          _0x18edd6 +
          ", pid=" +
          _0x284ae3 +
          ")",
      );
      return _0xeff0d8;
    } finally {
      if (_0x59ca0d) {
        CFRelease$1(_0x59ca0d);
      }
      if (_0x2bed80) {
        CFRelease$1(_0x2bed80);
      }
      if (_0x46d165) {
        CFRelease$1(_0x46d165);
      }
    }
  } catch (_0x4fca8d) {
    console.error("[MacStealth] Failed:", _0x4fca8d.message);
    return 0;
  }
}
