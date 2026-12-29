export const Xr = (e) => (e ?? "").toLowerCase().replace(/[\s+·•\-–—]/g, "");
export function Yr(e, t) {
  const n = Xr(e);
  const s = Xr(t);
  if (n && s) {
    if (n === s) {
      return [2, s.length];
    }
    if (n.includes(s)) {
      return [1, s.length];
    }
    if (s.includes(n)) {
      return [1, n.length];
    }
    return [0, 0];
  }
  return [0, 0];
}
