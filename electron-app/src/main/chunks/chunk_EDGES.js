const EDGES = ["n", "s", "e", "w", "ne", "nw", "se", "sw"];
export function isResizeEdge(_0x48505d) {
  return typeof _0x48505d === "string" && EDGES.includes(_0x48505d);
}
export const sameBounds = (_0x3d685b, _0x307f18) =>
  _0x3d685b.x === _0x307f18.x &&
  _0x3d685b.y === _0x307f18.y &&
  _0x3d685b.width === _0x307f18.width &&
  _0x3d685b.height === _0x307f18.height;
export const finite = (..._0xc5ae35) =>
  _0xc5ae35.every(
    (_0x2d0eec) => typeof _0x2d0eec === "number" && Number.isFinite(_0x2d0eec),
  );
