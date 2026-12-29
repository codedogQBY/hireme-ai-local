export let pt = null;
export function mt() {
  if (pt) {
    return pt;
  }
  let e;
  try {
    e = window.electronAPI?.platform;
  } catch {
    e = undefined;
  }
  if (e === "darwin" || e === "win32" || e === "linux") {
    pt = e;
    return e;
  }
  const t =
    typeof navigator !== "undefined"
      ? String(navigator.userAgentData?.platform || navigator.platform || "")
      : "";
  if (/mac|iphone|ipad/i.test(t)) {
    return "darwin";
  }
  if (/win/i.test(t)) {
    return "win32";
  }
  return "linux";
}
