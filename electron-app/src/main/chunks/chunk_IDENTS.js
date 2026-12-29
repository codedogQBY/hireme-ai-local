const IDENTS = "[0-9A-Za-z-]+(?:\\.[0-9A-Za-z-]+)*";
export const VERSION_RE = new RegExp(
  "^[vV]?(\\d+(?:\\.\\d+)*)(?:-(" + IDENTS + "))?(?:\\+" + IDENTS + ")?$",
);
export function winBasename(_0x199a55) {
  const _0x515167 = String(_0x199a55).replace(/[\\/]+$/, "");
  return _0x515167.slice(
    Math.max(_0x515167.lastIndexOf("\\"), _0x515167.lastIndexOf("/")) + 1,
  );
}
