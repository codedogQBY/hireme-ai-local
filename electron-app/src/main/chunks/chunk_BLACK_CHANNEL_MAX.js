const BLACK_CHANNEL_MAX = 8;
export function isAllBlack(_0x3368c4, _0x36aec7 = BLACK_CHANNEL_MAX) {
  if (!_0x3368c4 || _0x3368c4.length < 4) {
    return false;
  }
  for (let _0x7fe464 = 0; _0x7fe464 + 2 < _0x3368c4.length; _0x7fe464 += 4) {
    if (
      _0x3368c4[_0x7fe464] > _0x36aec7 ||
      _0x3368c4[_0x7fe464 + 1] > _0x36aec7 ||
      _0x3368c4[_0x7fe464 + 2] > _0x36aec7
    ) {
      return false;
    }
  }
  return true;
}
export const FRAMEWORK_LABELS = {
  react:
    "Frontend framework: React — function components + Hooks; parent→child via props, child→parent via callback props, cross-component via Context / state libs",
  vue: "Frontend framework: Vue 3 — <script setup> Composition API; parent→child via props, child→parent via emit, cross-component via provide/inject or Pinia",
  angular:
    "Frontend framework: Angular — components + services; @Input/@Output for parent-child, RxJS services for cross-component",
  svelte:
    "Frontend framework: Svelte — props for parent→child, createEventDispatcher for child→parent, stores for cross-component",
};
