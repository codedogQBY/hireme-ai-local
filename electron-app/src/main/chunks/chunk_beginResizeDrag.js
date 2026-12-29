export function beginResizeDrag(_0x524275, _0x299fa1, _0x23d906, _0x530ad7) {
  const _0xc7e0b6 = _0x524275.fromDip(_0x299fa1);
  return {
    edge: _0x23d906,
    limits: _0x530ad7,
    startDip: {
      ..._0x299fa1,
    },
    start: _0xc7e0b6,
    startScale: _0x524275.scaleAt(_0xc7e0b6),
    cursor: _0x524275.cursor(),
  };
}
function parseUiStyle(_0x13ee6f) {
  if (_0x13ee6f === "classic") {
    return "classic";
  } else {
    return "new";
  }
}
function parseThemePref(_0xec99b2) {
  if (_0xec99b2 === "light" || _0xec99b2 === "system") {
    return _0xec99b2;
  } else {
    return "dark";
  }
}
function parseOverlayThemePref(_0x136bf0) {
  if (_0x136bf0 === "light" || _0x136bf0 === "dark") {
    return _0x136bf0;
  } else {
    return "follow";
  }
}
export function isResolvedTheme(_0x414622) {
  return _0x414622 === "dark" || _0x414622 === "light";
}
export function parseThemePrefs(_0x1a537a) {
  if (!_0x1a537a || typeof _0x1a537a !== "object") {
    return null;
  }
  const {
    pref: _0x102154,
    overlayPref: _0x8c48b5,
    uiStyle: _0x428890,
  } = _0x1a537a;
  if (
    parseThemePref(_0x102154) !== _0x102154 ||
    parseOverlayThemePref(_0x8c48b5) !== _0x8c48b5 ||
    parseUiStyle(_0x428890) !== _0x428890
  ) {
    return null;
  }
  return {
    pref: _0x102154,
    overlayPref: _0x8c48b5,
    uiStyle: _0x428890,
  };
}
export function toAsrTokenAnswer(_0x555193) {
  if (!_0x555193) {
    return null;
  }
  return {
    token:
      typeof _0x555193.token === "string" && _0x555193.token
        ? _0x555193.token
        : undefined,
    expiresIn: Number(_0x555193.expiresIn) || undefined,
    forceProxy: _0x555193.error === "force_proxy_mode",
  };
}
