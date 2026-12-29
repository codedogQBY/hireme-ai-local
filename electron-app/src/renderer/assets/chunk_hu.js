export const hu = new Set(["ArrowUp", "PageUp", "Home"]);
export function gu(e, t, n, s, r = 30) {
  let a = false;
  let i = e.scrollTop;
  const o = () => {
    const o = e.scrollTop < i - 2;
    i = e.scrollTop;
    const l = (() => {
      const t = n?.();
      if (t) {
        return (
          t.getBoundingClientRect().bottom <=
          e.getBoundingClientRect().bottom + r
        );
      }
      return e.scrollHeight - e.scrollTop - e.clientHeight < r;
    })();
    if (a && o) {
      t.userUp();
    } else if (l) {
      t.atEnd();
    }
    s?.(l);
  };
  const l = (n) => {
    if (n.deltaY < 0 && e.scrollTop > 0) {
      t.userUp();
    }
  };
  const c = (e) => {
    if (hu.has(e.key)) {
      t.userUp();
    }
  };
  const u = (t) => {
    a = t.target === e;
  };
  const d = () => {
    a = false;
  };
  e.addEventListener("scroll", o, {
    passive: true,
  });
  e.addEventListener("wheel", l, {
    passive: true,
  });
  e.addEventListener("keydown", c);
  e.addEventListener("pointerdown", u);
  window.addEventListener("pointerup", d);
  return () => {
    e.removeEventListener("scroll", o);
    e.removeEventListener("wheel", l);
    e.removeEventListener("keydown", c);
    e.removeEventListener("pointerdown", u);
    window.removeEventListener("pointerup", d);
  };
}
