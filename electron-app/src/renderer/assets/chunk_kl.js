export function kl(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    t = ((t << 5) - t + e.charCodeAt(n)) | 0;
  }
  return Math.abs(t).toString(36);
}
export function jl(e) {
  try {
    const t = localStorage.getItem("hireme-resume-sections");
    if (t) {
      const n = JSON.parse(t);
      if (n.sourceHash === kl(e) && n.marked) {
        return n.marked;
      }
    }
  } catch {}
  return e;
}
