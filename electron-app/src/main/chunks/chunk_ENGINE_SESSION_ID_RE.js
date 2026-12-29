export const ENGINE_SESSION_ID_RE = /^me_[A-Za-z0-9_-]{8,64}$/;
export function createMockEngineQuit(_0x4176c4) {
  let _0x4abe8c = null;
  const _0x296753 = (_0x99306c) => _0x99306c.slice(0, 9) + "…";
  return {
    register(_0x5bdbf9, _0x181154) {
      if (false) {
        return {
          success: false,
          error: "network_error",
        };
      } else {
        if (!ENGINE_SESSION_ID_RE.test(_0x5bdbf9) || !_0x181154) {
          return;
        }
        _0x4abe8c = {
          id: _0x5bdbf9,
          token: _0x181154,
        };
      }
    },
    done(_0x242aa1) {
      if (_0x4abe8c?.id === _0x242aa1) {
        _0x4abe8c = null;
      }
    },
    active: () => _0x4abe8c?.id ?? null,
    async quit(_0x55adfc, _0x309591, _0x157559) {
      const _0x2ee83c = _0x4abe8c;
      if (
        !_0x2ee83c ||
        (_0x157559 !== undefined && _0x2ee83c.id !== _0x157559)
      ) {
        return;
      }
      _0x4abe8c = null;
      const _0x231253 = Date.now();
      let _0xb3d982 = null;
      try {
        _0xb3d982 = await _0x4176c4.send(
          _0x2ee83c.id,
          _0x2ee83c.token,
          _0x55adfc,
        );
      } catch {
        _0xb3d982 = null;
      }
      _0x4176c4.log(
        "[MockEngine] finish quit (" +
          _0x309591 +
          ") " +
          _0x296753(_0x2ee83c.id) +
          ": " +
          (_0xb3d982 ?? "no answer") +
          " in " +
          (Date.now() - _0x231253) +
          " ms",
      );
    },
  };
}
export const MOCK_ENGINE_PAGE_QUIT_MS = 15000;
