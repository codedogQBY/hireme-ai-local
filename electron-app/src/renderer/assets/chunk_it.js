export const it = {
  return: "↵",
  enter: "↵",
  backspace: "⌫",
  delete: "⌦",
  escape: "⎋",
  esc: "⎋",
  up: "↑",
  down: "↓",
  left: "←",
  right: "→",
  tab: "⇥",
  space: "Space",
  plus: "+",
  pageup: "PgUp",
  pagedown: "PgDn",
};
export const ot = {
  return: "Enter",
  enter: "Enter",
  backspace: "Backspace",
  delete: "Del",
  escape: "Esc",
  esc: "Esc",
  up: "↑",
  down: "↓",
  left: "←",
  right: "→",
  tab: "Tab",
  space: "Space",
  plus: "+",
  pageup: "PgUp",
  pagedown: "PgDn",
};
const lt = {
  add: "+",
  sub: "-",
  mult: "*",
  div: "/",
  dec: ".",
};
export function ct(e) {
  const t = /^num(\d|add|sub|mult|div|dec)$/i.exec(e);
  if (t) {
    return `Num ${lt[t[1].toLowerCase()] ?? t[1]}`;
  }
  return "";
}
export function ut(e, t) {
  const n = (t ? it : ot)[e.toLowerCase()];
  if (n) {
    return n;
  }
  return (
    ct(e) ||
    (e.length === 1 ? e.toUpperCase() : e.charAt(0).toUpperCase() + e.slice(1))
  );
}
