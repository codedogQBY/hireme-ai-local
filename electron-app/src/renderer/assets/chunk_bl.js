import { vl, yl } from "./chunk_xl.js";
export function bl(e, t) {
  const n = vl(e);
  return t === "auto" && !n.used && !n.shown;
}
export function wl(e) {
  const t = vl(e);
  if (!t.used) {
    yl(e, {
      ...t,
      used: true,
    });
  }
}
