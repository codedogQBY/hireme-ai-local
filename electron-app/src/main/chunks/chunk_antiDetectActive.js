let antiDetectActive = false;
export async function enterAntiDetectMode() {
  if (process.platform !== "darwin") {
    return false;
  }
  try {
    const { app: _0x209e02 } = require("electron");
    _0x209e02.setActivationPolicy("accessory");
    antiDetectActive = true;
    console.log(
      "[MacStealth] Anti-detect mode ON — activationPolicy → accessory",
    );
    return true;
  } catch (_0x252edf) {
    console.error(
      "[MacStealth] enterAntiDetectMode failed:",
      _0x252edf.message,
    );
    return false;
  }
}
export async function exitAntiDetectMode() {
  if (process.platform !== "darwin") {
    return;
  }
  try {
    const { app: _0x5ccf56 } = require("electron");
    _0x5ccf56.setActivationPolicy("regular");
    antiDetectActive = false;
    console.log(
      "[MacStealth] Anti-detect mode OFF — activationPolicy → regular",
    );
  } catch (_0x15e770) {
    console.error("[MacStealth] exitAntiDetectMode failed:", _0x15e770.message);
  }
}
