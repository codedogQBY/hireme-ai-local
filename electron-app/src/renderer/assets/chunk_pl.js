let pl = null;
export function ml() {
  if (!pl) {
    pl = Promise.resolve(window.electronAPI?.stealth?.elevationKind?.())
      .then((e) => {
        if (e === "none" || e === "full" || e === "default") {
          return e;
        }
        return "unknown";
      })
      .catch(() => "unknown");
  }
  return pl;
}
