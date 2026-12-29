export const OVERLAY_BACKING = {
  dark: "#0f0f1a",
  light: "#f6f6f8",
};
let mainWindow = null;
export function setMainWindow(_0x511da) {
  mainWindow = _0x511da;
}
export function clearMainWindow(_0x3bad88) {
  if (mainWindow !== _0x3bad88) {
    return false;
  }
  mainWindow = null;
  return true;
}
export function getLiveMainWindow() {
  if (mainWindow && !mainWindow.isDestroyed()) {
    return mainWindow;
  } else {
    return null;
  }
}
