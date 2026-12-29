export const ECHO_MIN_ORDERED = 5;
export const OWN_WORDS = 2;
const SKIP = /[\s\p{P}\p{S}]/u;
const ALNUM = /^[a-z0-9]$/;
function units(_0x177a81) {
  const _0x14d790 = [];
  const _0x53bbe9 = [];
  let _0x4d76c7 = true;
  for (const _0x2af42a of _0x177a81) {
    if (SKIP.test(_0x2af42a)) {
      _0x4d76c7 = true;
      continue;
    }
    _0x14d790.push(_0x2af42a.toLowerCase());
    _0x53bbe9.push(_0x4d76c7);
    _0x4d76c7 = false;
  }
  _0x53bbe9.push(true);
  return {
    u: _0x14d790,
    brk: _0x53bbe9,
  };
}
function lisLength(_0x44387c) {
  const _0xe65912 = [];
  for (const _0xd4e45 of _0x44387c) {
    let _0x2125bd = 0;
    let _0x55672c = _0xe65912.length;
    while (_0x2125bd < _0x55672c) {
      const _0x1a8dc8 = (_0x2125bd + _0x55672c) >> 1;
      if (_0xe65912[_0x1a8dc8] < _0xd4e45) {
        _0x2125bd = _0x1a8dc8 + 1;
      } else {
        _0x55672c = _0x1a8dc8;
      }
    }
    _0xe65912[_0x2125bd] = _0xd4e45;
  }
  return _0xe65912.length;
}
function runLength(_0x15d9d9) {
  const _0x340e57 = new Map();
  let _0x57ba67 = 0;
  for (const _0xe3f12d of _0x15d9d9) {
    const _0x190a1c = (_0x340e57.get(_0xe3f12d - 1) || 0) + 1;
    if (_0x190a1c > (_0x340e57.get(_0xe3f12d) || 0)) {
      _0x340e57.set(_0xe3f12d, _0x190a1c);
    }
    if (_0x190a1c > _0x57ba67) {
      _0x57ba67 = _0x190a1c;
    }
  }
  return _0x57ba67;
}
export function corpusCoverage(_0x2c8e22, _0x20b0a6) {
  const _0x4b71e2 = units(typeof _0x2c8e22 === "string" ? _0x2c8e22 : "");
  const _0x24a84d = _0x4b71e2.u.length;
  if (_0x24a84d === 0 || !Array.isArray(_0x20b0a6) || _0x20b0a6.length === 0) {
    return {
      coverage: 0,
      inOrder: 0,
      run: 0,
      chars: _0x24a84d,
      own: _0x24a84d,
    };
  }
  const _0x51159b = _0x20b0a6
    .map((_0x367d8a, _0x162c94) => ({
      idx: _0x162c94,
      u: typeof _0x367d8a === "string" ? units(_0x367d8a).u : [],
    }))
    .filter((_0x2e5be8) => _0x2e5be8.u.length >= 2)
    .sort(
      (_0x421263, _0x28967f) =>
        _0x28967f.u.length - _0x421263.u.length ||
        _0x421263.idx - _0x28967f.idx,
    );
  const _0x9fa7db = new Array(_0x24a84d).fill(false);
  const _0x3fe4c6 = [];
  for (const _0x577a6f of _0x51159b) {
    const _0xac1b5 = _0x577a6f.u.length;
    const _0x48de74 = ALNUM.test(_0x577a6f.u[0]);
    const _0x3cd001 = ALNUM.test(_0x577a6f.u[_0xac1b5 - 1]);
    for (let _0x552a83 = 0; _0x552a83 + _0xac1b5 <= _0x24a84d; _0x552a83++) {
      let _0x227540 = true;
      for (let _0x18dff1 = 0; _0x18dff1 < _0xac1b5; _0x18dff1++) {
        if (
          _0x9fa7db[_0x552a83 + _0x18dff1] ||
          _0x4b71e2.u[_0x552a83 + _0x18dff1] !== _0x577a6f.u[_0x18dff1]
        ) {
          _0x227540 = false;
          break;
        }
      }
      if (!_0x227540) {
        continue;
      }
      if (
        _0x48de74 &&
        _0x552a83 > 0 &&
        !_0x4b71e2.brk[_0x552a83] &&
        ALNUM.test(_0x4b71e2.u[_0x552a83 - 1])
      ) {
        continue;
      }
      if (
        _0x3cd001 &&
        _0x552a83 + _0xac1b5 < _0x24a84d &&
        !_0x4b71e2.brk[_0x552a83 + _0xac1b5] &&
        ALNUM.test(_0x4b71e2.u[_0x552a83 + _0xac1b5])
      ) {
        continue;
      }
      for (let _0x20c1f9 = 0; _0x20c1f9 < _0xac1b5; _0x20c1f9++) {
        _0x9fa7db[_0x552a83 + _0x20c1f9] = true;
      }
      _0x3fe4c6.push({
        pos: _0x552a83,
        idx: _0x577a6f.idx,
      });
      _0x552a83 += _0xac1b5 - 1;
    }
  }
  const _0x11bd15 = _0x9fa7db.reduce(
    (_0x1f27dd, _0x1cb08d) => _0x1f27dd + (_0x1cb08d ? 1 : 0),
    0,
  );
  _0x3fe4c6.sort((_0x56c1c4, _0x15eb65) => _0x56c1c4.pos - _0x15eb65.pos);
  const _0x245c07 = _0x3fe4c6.map((_0xef3016) => _0xef3016.idx);
  let _0x32af7b = 0;
  for (let _0x29366f = 0; _0x29366f < _0x24a84d; _0x29366f++) {
    if (_0x9fa7db[_0x29366f]) {
      continue;
    }
    let _0x2ada05 = _0x29366f;
    while (_0x2ada05 < _0x24a84d && !_0x9fa7db[_0x2ada05]) {
      _0x2ada05++;
    }
    const _0x2143e1 = _0x2ada05 - _0x29366f;
    const _0x29f95f = _0x51159b.some(
      ({ u: _0x6c0ab5 }) =>
        _0x6c0ab5.length > _0x2143e1 &&
        (_0x6c0ab5
          .slice(0, _0x2143e1)
          .every(
            (_0xacf77d, _0x4fa9d9) =>
              _0xacf77d === _0x4b71e2.u[_0x29366f + _0x4fa9d9],
          ) ||
          _0x6c0ab5
            .slice(-_0x2143e1)
            .every(
              (_0x2b64ff, _0x465afd) =>
                _0x2b64ff === _0x4b71e2.u[_0x29366f + _0x465afd],
            )),
    );
    if (!_0x29f95f && _0x2143e1 > _0x32af7b) {
      _0x32af7b = _0x2143e1;
    }
    _0x29366f = _0x2ada05;
  }
  return {
    coverage: _0x11bd15 / _0x24a84d,
    inOrder: lisLength(_0x245c07),
    run: runLength(_0x245c07),
    chars: _0x24a84d,
    own: _0x32af7b,
  };
}
export function answerLog() {
  return {
    samples: [],
    levels: [],
    handshake: null,
  };
}
