const MIN_VISIBLE = 48;
function visibleOn(_0x12cac4, _0x46715e) {
  return {
    w:
      Math.min(_0x12cac4.x + _0x12cac4.width, _0x46715e.x + _0x46715e.width) -
      Math.max(_0x12cac4.x, _0x46715e.x),
    h:
      Math.min(_0x12cac4.y + _0x12cac4.height, _0x46715e.y + _0x46715e.height) -
      Math.max(_0x12cac4.y, _0x46715e.y),
  };
}
export function overlayMoveTarget(
  _0x5909c4,
  _0x4068fd,
  _0xab425b,
  _0x2f9d35,
  _0x2d415b = MIN_VISIBLE,
) {
  const _0x54a925 = {
    ..._0x5909c4,
    x: _0x5909c4.x + _0x4068fd,
    y: _0x5909c4.y + _0xab425b,
  };
  if (!_0x2f9d35.length) {
    return {
      x: _0x54a925.x,
      y: _0x54a925.y,
    };
  }
  const _0x369daa = (_0x598a6a) => Math.min(_0x2d415b, _0x598a6a);
  if (
    _0x2f9d35.some((_0x4f9f50) => {
      const _0x1fd72e = visibleOn(_0x54a925, _0x4f9f50);
      return (
        _0x1fd72e.w >= _0x369daa(_0x5909c4.width) &&
        _0x1fd72e.h >= _0x369daa(_0x5909c4.height) &&
        _0x54a925.y >= _0x4f9f50.y &&
        _0x54a925.y < _0x4f9f50.y + _0x4f9f50.height
      );
    })
  ) {
    return {
      x: _0x54a925.x,
      y: _0x54a925.y,
    };
  }
  let _0x9b7db8 = _0x2f9d35[0];
  let _0x9b6c81 = -1;
  for (const _0x17f3fd of _0x2f9d35) {
    const _0x389108 = visibleOn(_0x5909c4, _0x17f3fd);
    const _0x48238d = Math.max(0, _0x389108.w) * Math.max(0, _0x389108.h);
    if (_0x48238d > _0x9b6c81) {
      _0x9b6c81 = _0x48238d;
      _0x9b7db8 = _0x17f3fd;
    }
  }
  const _0x2eb0ab = _0x9b7db8.x - _0x5909c4.width + _0x369daa(_0x5909c4.width);
  const _0x2b29df = _0x9b7db8.x + _0x9b7db8.width - _0x369daa(_0x5909c4.width);
  const _0x4225df = _0x9b7db8.y;
  const _0x4414db =
    _0x9b7db8.y + _0x9b7db8.height - _0x369daa(_0x5909c4.height);
  return {
    x: Math.min(Math.max(_0x54a925.x, _0x2eb0ab), _0x2b29df),
    y: Math.min(Math.max(_0x54a925.y, _0x4225df), _0x4414db),
  };
}
export function overlayRescue(
  _0x701edb,
  _0x381786,
  _0x21c844,
  _0xc532a6 = MIN_VISIBLE,
) {
  const _0xc7fc32 = (_0x493169) => Math.min(_0xc532a6, _0x493169);
  const _0x3ec2ac = _0x381786.some((_0x2b41be) => {
    const _0x1935dc = visibleOn(_0x701edb, _0x2b41be);
    return (
      _0x1935dc.w >= _0xc7fc32(_0x701edb.width) &&
      _0x1935dc.h >= _0xc7fc32(_0x701edb.height) &&
      _0x701edb.y >= _0x2b41be.y - _0xc532a6 &&
      _0x701edb.y < _0x2b41be.y + _0x2b41be.height
    );
  });
  if (_0x3ec2ac) {
    return null;
  }
  return {
    x:
      _0x21c844.x +
      Math.max(0, Math.min(50, _0x21c844.width - _0x701edb.width)),
    y:
      _0x21c844.y +
      Math.max(0, Math.min(100, _0x21c844.height - _0x701edb.height)),
  };
}
