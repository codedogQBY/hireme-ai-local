const Jr = /((?:19|20)\d\d)(?:\s*[.\-/年]\s*(\d{1,2})(?!\d))?/g;
export function ea(e) {
  const t = new Set();
  for (const n of e.matchAll(Jr)) {
    t.add(n[1]);
    if (n[2]) {
      t.add(n[1] + n[2].padStart(2, "0"));
    }
  }
  return t;
}
export function ta(e) {
  const t = [...(e ?? "").matchAll(Jr)][0];
  if (t) {
    if (t[2]) {
      return t[1] + t[2].padStart(2, "0");
    }
    return t[1];
  }
  return "";
}
