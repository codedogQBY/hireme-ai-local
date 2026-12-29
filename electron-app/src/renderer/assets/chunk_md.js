const md = "hireme-mock-mic";
export function hd() {
  try {
    return localStorage.getItem(md) || "";
  } catch {
    return "";
  }
}
export function gd(e) {
  try {
    if (e) {
      localStorage.setItem(md, e);
    } else {
      localStorage.removeItem(md);
    }
  } catch {}
}
