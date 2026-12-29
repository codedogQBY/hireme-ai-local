export function ko(e) {
  if (!e || typeof e !== "object") {
    return "";
  }
  const { trigger: t, title: n, content: s } = e;
  const r = [t, n, s].map((e) => {
    if (typeof e === "string") {
      return e;
    }
    return "";
  });
  if (r.some((e) => e.trim())) {
    return JSON.stringify(r);
  }
  return "";
}
export function jo(e, t, n) {
  const s = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return [];
  };
  const r = (e) =>
    String(e?.trigger ?? "")
      .trim()
      .toLowerCase();
  const a = new Set(s(e).map(ko));
  const i = new Set(s(t).map(ko));
  const o = new Set(s(n).map(ko));
  const l = s(n).filter((e) => {
    const t = ko(e);
    return t && !i.has(t) && !a.has(t);
  });
  const c = [];
  for (const u of s(t)) {
    const e = ko(u);
    if (!e || o.has(e) || !a.has(e)) {
      c.push(u);
      continue;
    }
    const t = r(u) ? l.findIndex((e) => r(e) === r(u)) : -1;
    if (t >= 0) {
      c.push(...l.splice(t, 1));
    }
  }
  return [...c, ...l];
}
