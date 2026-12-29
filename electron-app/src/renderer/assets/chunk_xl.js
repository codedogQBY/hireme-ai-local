const xl = "hireme-manual-hint";
export function vl(e) {
  try {
    const t = JSON.parse(e.getItem(xl) || "{}");
    if (t && typeof t === "object" && !Array.isArray(t)) {
      return t;
    }
    return {};
  } catch {
    return {};
  }
}
export function yl(e, t) {
  try {
    e.setItem(xl, JSON.stringify(t));
  } catch {}
}
