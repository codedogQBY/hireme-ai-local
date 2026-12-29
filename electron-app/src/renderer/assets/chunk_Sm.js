const Sm = "hireme-resume-page-draft";
const Cm = ["resume", "jd"];
export function Mm(e = localStorage) {
  try {
    const t = e.getItem(Sm);
    if (!t) {
      return {};
    }
    const n = JSON.parse(t);
    if (!n || typeof n !== "object") {
      return {};
    }
    const s = {};
    for (const e of Cm) {
      if (typeof n[e] === "string" && n[e].trim()) {
        s[e] = n[e];
      }
    }
    return s;
  } catch {
    return {};
  }
}
function Am(e, t) {
  try {
    if (Object.keys(e).length === 0) {
      t.removeItem(Sm);
    } else {
      t.setItem(Sm, JSON.stringify(e));
    }
  } catch {
    try {
      t.removeItem(Sm);
    } catch {}
  }
}
export function zm(e, t, n = localStorage) {
  const s = Mm(n);
  if (t.trim()) {
    s[e] = t;
  } else {
    delete s[e];
  }
  Am(s, n);
}
export function Em(e, t = localStorage) {
  const n = Mm(t);
  if (n.resume !== undefined && n.resume.trim() === e.trim()) {
    delete n.resume;
    Am(n, t);
  }
}
