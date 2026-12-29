const MARGIN = 4;
function overlap(_0x51a0d6, _0x525dc5) {
  const _0x219254 =
    Math.min(_0x51a0d6.x + _0x51a0d6.width, _0x525dc5.x + _0x525dc5.width) -
    Math.max(_0x51a0d6.x, _0x525dc5.x);
  const _0x191083 =
    Math.min(_0x51a0d6.y + _0x51a0d6.height, _0x525dc5.y + _0x525dc5.height) -
    Math.max(_0x51a0d6.y, _0x525dc5.y);
  if (_0x219254 > 0 && _0x191083 > 0) {
    return _0x219254 * _0x191083;
  } else {
    return 0;
  }
}
export function placeNotesWindow(
  _0xe53bbc,
  _0x1e26c3,
  _0xd0071b,
  _0x32f351,
  _0x2f6ddc = 16,
) {
  const _0x342b0c = Math.max(
    1,
    Math.min(_0x32f351.width, _0xd0071b.width - MARGIN * 2),
  );
  const _0x3bf34c = Math.max(
    1,
    Math.min(_0x32f351.height, _0xd0071b.height - MARGIN * 2),
  );
  const _0x58a39b = _0xd0071b.x + MARGIN;
  const _0x535e51 = _0xd0071b.x + _0xd0071b.width - MARGIN - _0x342b0c;
  const _0x26fd13 = _0xd0071b.y + MARGIN;
  const _0x26de8f = _0xd0071b.y + _0xd0071b.height - MARGIN - _0x3bf34c;
  const _0x5c94b2 = (_0x1ccee6) =>
    Math.round(Math.min(Math.max(_0x1ccee6, _0x58a39b), _0x535e51));
  const _0x47533e = (_0x63eff8) =>
    Math.round(Math.min(Math.max(_0x63eff8, _0x26fd13), _0x26de8f));
  const _0xbce979 = _0x1e26c3.filter(
    (_0x1debbe) => overlap(_0x1debbe, _0xd0071b) > 0,
  );
  const _0x5228b9 =
    Math.max(
      _0xe53bbc.x + _0xe53bbc.width,
      ..._0xbce979.map((_0x52878d) => _0x52878d.x + _0x52878d.width),
    ) + _0x2f6ddc;
  const _0x403920 = [
    [_0x5228b9, _0xe53bbc.y],
    [_0xe53bbc.x + _0xe53bbc.width + _0x2f6ddc, _0xe53bbc.y],
    [_0xe53bbc.x - _0x2f6ddc - _0x342b0c, _0xe53bbc.y],
    [_0xe53bbc.x, _0xe53bbc.y + _0xe53bbc.height + _0x2f6ddc],
    [_0xe53bbc.x, _0xe53bbc.y - _0x2f6ddc - _0x3bf34c],
  ];
  let _0x94404a = null;
  for (const [_0x1e9f0c, _0x52a097] of _0x403920) {
    const _0x1aaeda = {
      x: _0x5c94b2(_0x1e9f0c),
      y: _0x47533e(_0x52a097),
      width: _0x342b0c,
      height: _0x3bf34c,
    };
    const _0x120e84 = overlap(_0x1aaeda, _0xe53bbc);
    const _0x1fc082 = _0xbce979.reduce(
      (_0xccc1ad, _0x46d36d) => _0xccc1ad + overlap(_0x1aaeda, _0x46d36d),
      0,
    );
    if (_0x120e84 === 0 && _0x1fc082 === 0) {
      return _0x1aaeda;
    }
    if (
      !_0x94404a ||
      _0x120e84 < _0x94404a.onOverlay ||
      (_0x120e84 === _0x94404a.onOverlay && _0x1fc082 < _0x94404a.onOthers)
    ) {
      _0x94404a = {
        r: _0x1aaeda,
        onOverlay: _0x120e84,
        onOthers: _0x1fc082,
      };
    }
  }
  return _0x94404a.r;
}
export const openModals = new Set();
export const opaqueOverlays = new WeakSet();
export const overlaysShown = new WeakSet();
