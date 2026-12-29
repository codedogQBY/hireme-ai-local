export function overlaySizeLimits(_0x2c80a9) {
  return {
    minW: 300,
    minH: 200,
    maxW: Math.max(900, Math.min(1600, _0x2c80a9.width - 40)),
    maxH: Math.max(800, Math.min(1600, _0x2c80a9.height - 40)),
  };
}
export const NOTES_SIZE_LIMITS = {
  minW: 260,
  minH: 220,
  maxW: 720,
  maxH: 900,
};
const limitsByWindow = new WeakMap();
export function setResizeLimits(_0x226467, _0x1170b0) {
  limitsByWindow.set(_0x226467, _0x1170b0);
}
export function getResizeLimits(_0x98ebbe) {
  return limitsByWindow.get(_0x98ebbe);
}
