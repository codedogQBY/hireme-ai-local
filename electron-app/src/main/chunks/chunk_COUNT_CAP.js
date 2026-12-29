export const COUNT_CAP = 100000;
export const bump$2 = (_0x198121) => {
  if (_0x198121 >= COUNT_CAP) {
    return COUNT_CAP;
  }
  return _0x198121 + 1;
};
const WAIT_KEYS = [
  "mergeWaitPunctMs",
  "mergeWaitOpenMs",
  "mergeWaitPlainMs",
  "incompleteWaitMs",
  "classifyCapMs",
  "vadSilenceMs",
  "specDelayMs",
];
export function waitsOf(_0x35eb4f) {
  if (!_0x35eb4f || typeof _0x35eb4f !== "object") {
    return null;
  }
  const _0x19f730 =
    _0x35eb4f.speculate === "punct" || _0x35eb4f.speculate === "all"
      ? _0x35eb4f.speculate
      : "off";
  const _0x5561e2 = {
    speculate: _0x19f730,
  };
  for (const _0x2b2c89 of WAIT_KEYS) {
    const _0x5ca5fd = _0x35eb4f[_0x2b2c89];
    if (!Number.isInteger(_0x5ca5fd) || _0x5ca5fd < 0 || _0x5ca5fd > 10000) {
      return null;
    }
    _0x5561e2[_0x2b2c89] = _0x5ca5fd;
  }
  return _0x5561e2;
}
export const PRIMARY_DEAD_KINDS = [
  "tls",
  "reset",
  "network",
  "timeout",
  "http5xx",
  "http4xx",
  "other",
];
