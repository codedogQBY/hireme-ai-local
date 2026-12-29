import { CONNECTOR, FOLLOW_UP } from "./chunk_CONNECTOR_TOKENS.js";
function endsWithToken(_0x3d40b5, _0x1ff07b) {
  for (const _0x144077 of _0x1ff07b.byFirst.values()) {
    for (const _0x3803a6 of _0x144077) {
      if (_0x3803a6.length > _0x3d40b5.length) {
        continue;
      }
      const _0x584b90 = _0x3d40b5.length - _0x3803a6.length;
      if (
        _0x3803a6.every(
          (_0x438b97, _0x23999a) =>
            _0x3d40b5[_0x584b90 + _0x23999a] === _0x438b97,
        )
      ) {
        return true;
      }
    }
  }
  return false;
}
export const stopsOnConnector = (_0x135702) =>
  endsWithToken(_0x135702, CONNECTOR) && !endsWithToken(_0x135702, FOLLOW_UP);
