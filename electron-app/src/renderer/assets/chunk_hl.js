let hl = null;
export function gl(e) {
  const t = Promise.all([hl, e]).then(
    () => {},
    () => {},
  );
  hl = t;
  t.then(() => {
    if (hl === t) {
      hl = null;
    }
  });
}
export function fl(e) {
  const t = hl;
  if (t) {
    return new Promise((n) => {
      const s = setTimeout(n, e);
      t.then(() => {
        clearTimeout(s);
        n();
      });
    });
  }
  return Promise.resolve();
}
