import { finite, isResizeEdge, sameBounds } from "./chunk_EDGES.js";
export function dipDragSpace(_0x3d8406) {
  return {
    cursor: _0x3d8406,
    fromDip: (_0x25aa11) => ({
      ..._0x25aa11,
    }),
    toDip: (_0xb1b2fa) => ({
      ..._0xb1b2fa,
    }),
    scaleAt: () => 1,
  };
}
export function physicalDragSpace(_0xd71ac7, _0x5850ad) {
  return {
    cursor: () => _0xd71ac7.dipToScreenPoint(_0xd71ac7.getCursorScreenPoint()),
    fromDip: (_0x3888bf) => _0xd71ac7.dipToScreenRect(_0x5850ad, _0x3888bf),
    toDip: (_0x57134f) => _0xd71ac7.screenToDipRect(null, _0x57134f),
    scaleAt: (_0xa34421) =>
      _0xd71ac7.getDisplayMatching(_0xd71ac7.screenToDipRect(null, _0xa34421))
        .scaleFactor,
  };
}
function scaleLimits(_0x993a4e, _0x59451e) {
  if (_0x59451e === 1 || !Number.isFinite(_0x59451e) || _0x59451e <= 0) {
    return _0x993a4e;
  }
  return {
    minW: Math.round(_0x993a4e.minW * _0x59451e),
    minH: Math.round(_0x993a4e.minH * _0x59451e),
    maxW: Math.round(_0x993a4e.maxW * _0x59451e),
    maxH: Math.round(_0x993a4e.maxH * _0x59451e),
  };
}
export function resizeDragTarget(_0x54037f, _0x222f6c) {
  const _0x1dc834 = _0x54037f.cursor();
  const _0x35613c = _0x1dc834.x - _0x222f6c.cursor.x;
  const _0x14f1a6 = _0x1dc834.y - _0x222f6c.cursor.y;
  const _0x2934d3 = (_0x3fea12) =>
    computeResizedBounds(
      _0x222f6c.start,
      _0x222f6c.edge,
      _0x35613c,
      _0x14f1a6,
      scaleLimits(_0x222f6c.limits, _0x3fea12),
    );
  let _0x3899d3 = _0x2934d3(_0x222f6c.startScale);
  const _0x50f9d3 = _0x54037f.scaleAt(_0x3899d3);
  if (_0x50f9d3 !== _0x222f6c.startScale) {
    _0x3899d3 = _0x2934d3(_0x50f9d3);
  }
  if (sameBounds(_0x3899d3, _0x222f6c.start)) {
    return {
      ..._0x222f6c.startDip,
    };
  }
  return _0x54037f.toDip(_0x3899d3);
}
function computeResizedBounds(
  _0x2195f8,
  _0x3f27a5,
  _0x373420,
  _0x355a36,
  _0x425306,
) {
  const _0x488899 = {
    x: Math.round(_0x2195f8.x),
    y: Math.round(_0x2195f8.y),
    width: Math.round(_0x2195f8.width),
    height: Math.round(_0x2195f8.height),
  };
  if (!finite(_0x2195f8.x, _0x2195f8.y, _0x2195f8.width, _0x2195f8.height)) {
    return {
      ..._0x2195f8,
    };
  }
  if (
    !isResizeEdge(_0x3f27a5) ||
    !finite(
      _0x373420,
      _0x355a36,
      _0x425306.minW,
      _0x425306.minH,
      _0x425306.maxW,
      _0x425306.maxH,
    )
  ) {
    return _0x488899;
  }
  const _0x50c045 = Math.max(1, Math.round(_0x425306.minW));
  const _0x5c5a81 = Math.max(1, Math.round(_0x425306.minH));
  const _0x3879e9 = Math.max(_0x50c045, Math.round(_0x425306.maxW));
  const _0x2febdb = Math.max(_0x5c5a81, Math.round(_0x425306.maxH));
  const _0x8c5ebe = {
    ..._0x488899,
  };
  if (_0x3f27a5.includes("e")) {
    _0x8c5ebe.width = Math.min(
      _0x3879e9,
      Math.max(_0x50c045, Math.round(_0x488899.width + _0x373420)),
    );
  }
  if (_0x3f27a5.includes("w")) {
    _0x8c5ebe.width = Math.min(
      _0x3879e9,
      Math.max(_0x50c045, Math.round(_0x488899.width - _0x373420)),
    );
    _0x8c5ebe.x = _0x488899.x + _0x488899.width - _0x8c5ebe.width;
  }
  if (_0x3f27a5.includes("s")) {
    _0x8c5ebe.height = Math.min(
      _0x2febdb,
      Math.max(_0x5c5a81, Math.round(_0x488899.height + _0x355a36)),
    );
  }
  if (_0x3f27a5.includes("n")) {
    _0x8c5ebe.height = Math.min(
      _0x2febdb,
      Math.max(_0x5c5a81, Math.round(_0x488899.height - _0x355a36)),
    );
    _0x8c5ebe.y = _0x488899.y + _0x488899.height - _0x8c5ebe.height;
  }
  return _0x8c5ebe;
}
