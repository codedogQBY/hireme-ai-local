const Be = new Map();
let We = "";
export let Ve = -Infinity;
export function Ke(e) {
  We = e;
  Ve = performance.now();
}
export function Qe(e, t, n, s) {
  const r = t instanceof Date ? t : new Date(t);
  if (Number.isNaN(r.getTime())) {
    return "Invalid Date";
  }
  const a = s?.timeZone !== undefined;
  const i = `${e}|${n ?? ""}|${s ? JSON.stringify(s) : ""}`;
  let o = Be.get(
    `${a ? "" : (performance.now() - Ve >= 60000 && Ke(new Intl.DateTimeFormat().resolvedOptions().timeZone), We)}|${i}`,
  );
  if (!o) {
    o = new Intl.DateTimeFormat(
      n,
      ((e, t) => {
        const n = {
          ...t,
        };
        if (n.dateStyle !== undefined || n.timeStyle !== undefined) {
          return n;
        }
        const s =
          n.weekday !== undefined ||
          n.year !== undefined ||
          n.month !== undefined ||
          n.day !== undefined;
        const r =
          n.dayPeriod !== undefined ||
          n.hour !== undefined ||
          n.minute !== undefined ||
          n.second !== undefined ||
          n.fractionalSecondDigits !== undefined;
        if (!((e !== "time" && s) || (e !== "date" && r))) {
          if (e !== "time") {
            Object.assign(n, {
              year: "numeric",
              month: "numeric",
              day: "numeric",
            });
          }
          if (e !== "date") {
            Object.assign(n, {
              hour: "numeric",
              minute: "numeric",
              second: "numeric",
            });
          }
        }
        return n;
      })(e, s),
    );
    let t = "";
    if (!a) {
      t = o.resolvedOptions().timeZone;
      Ke(t);
    }
    Be.set(`${t}|${i}`, o);
  }
  return o.format(r);
}
export function Ge(e, t, n) {
  return Qe("time", e, t, n);
}
export function Ze(e, t, n) {
  return Qe("date", e, t, n);
}
export function Xe(e, t, n) {
  return Qe("any", e, t, n);
}
