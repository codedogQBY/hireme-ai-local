import { path } from "./chunk_electron.js";
export const processPath = path.join(__dirname, "./local-asr-process.js");
const LOCAL_ASR_LOAD_TIMEOUT_MS = 20000;
const SELF_TEST = {
  SECONDS: 20,
  MAX_RTF: 0.5,
  MAX_RSS_MB: 1536,
  LOAD_TIMEOUT_MS: LOCAL_ASR_LOAD_TIMEOUT_MS,
  MAX_LOAD_MS: LOCAL_ASR_LOAD_TIMEOUT_MS / 2,
  DECODE_MARGIN_MS: 5000,
  TIMER_SLACK_MS: 2000,
};
export function runLocalAsrSelfTest(_0x2cc995) {
  const _0x4e26a4 = {
    ...SELF_TEST,
    ..._0x2cc995.limits,
  };
  const _0x4b4cba = _0x2cc995.now || Date.now;
  let _0xcbf41a = () => {};
  let _0x4cd83b = null;
  let _0x454cb4 = null;
  let _0x1ba5b6 = false;
  const _0x52e92f = new Promise((_0x455033) => {
    _0xcbf41a = (_0x4f61ba) => {
      if (_0x1ba5b6) {
        return;
      }
      _0x1ba5b6 = true;
      if (_0x454cb4) {
        clearTimeout(_0x454cb4);
      }
      const _0x5bdf77 = _0x4cd83b;
      _0x4cd83b = null;
      if (_0x5bdf77) {
        try {
          _0x5bdf77.kill();
        } catch {}
      }
      _0x455033(_0x4f61ba);
    };
  });
  const _0x1782ce = (_0x14c61a, _0xc920eb, _0x444c19 = {}) =>
    _0xcbf41a({
      ok: false,
      rtf: -1,
      rssMB: -1,
      loadMs: -1,
      reason: _0x14c61a,
      detail: _0xc920eb,
      ..._0x444c19,
    });
  const _0x4a6a77 = _0x4b4cba();
  let _0x10e805 = -1;
  let _0x2bf0d3 = 0;
  try {
    _0x4cd83b = _0x2cc995.spawn();
  } catch (_0x297a10) {
    _0x1782ce("engine", "spawn: " + _0x297a10?.message);
    return {
      result: _0x52e92f,
      cancel: () => {},
    };
  }
  const _0x5b0cb9 = _0x4cd83b;
  _0x454cb4 = setTimeout(
    () => _0x1782ce("engine", "load timeout"),
    _0x4e26a4.LOAD_TIMEOUT_MS,
  );
  _0x5b0cb9.on("message", (_0x451d0f) => {
    if (_0x1ba5b6 || !_0x451d0f) {
      return;
    }
    if (_0x451d0f.op === "ready") {
      _0x10e805 = _0x4b4cba() - _0x4a6a77;
      if (_0x454cb4) {
        clearTimeout(_0x454cb4);
      }
      if (_0x10e805 > _0x4e26a4.MAX_LOAD_MS) {
        _0x1782ce("slow", "slow load", {
          loadMs: _0x10e805,
        });
        return;
      }
      const _0xcaeb7e =
        _0x4e26a4.SECONDS * 1000 * _0x4e26a4.MAX_RTF +
        _0x4e26a4.DECODE_MARGIN_MS;
      _0x2bf0d3 = _0x4b4cba();
      _0x454cb4 = setTimeout(() => {
        const _0x1be66e = _0x4b4cba() - _0x2bf0d3;
        _0x1782ce("slow", "decode timeout", {
          rtf: _0x1be66e / (_0x4e26a4.SECONDS * 1000),
          loadMs: _0x10e805,
          ...(_0x1be66e <= _0xcaeb7e + _0x4e26a4.TIMER_SLACK_MS
            ? {
                measured: true,
              }
            : {}),
        });
      }, _0xcaeb7e);
      _0x5b0cb9.postMessage({
        op: "selftest",
        seconds: _0x4e26a4.SECONDS,
      });
    } else if (_0x451d0f.op === "selftest") {
      const _0x5ce2d0 = Number(_0x451d0f.audioMs);
      const _0x126573 =
        _0x5ce2d0 > 0 ? Number(_0x451d0f.decodeMs) / _0x5ce2d0 : -1;
      const _0x2a8f55 = Number.isFinite(_0x451d0f.rssMB)
        ? Math.round(_0x451d0f.rssMB)
        : -1;
      if (!(_0x126573 >= 0)) {
        _0x1782ce("engine", "no measurement", {
          loadMs: _0x10e805,
        });
        return;
      }
      const _0x4481d8 =
        _0x126573 > _0x4e26a4.MAX_RTF
          ? "slow"
          : _0x2a8f55 < 0 || _0x2a8f55 > _0x4e26a4.MAX_RSS_MB
            ? "heavy"
            : undefined;
      const _0x4787ad =
        _0x4481d8 === "slow" || (_0x4481d8 === "heavy" && _0x2a8f55 >= 0);
      _0xcbf41a({
        ok: !_0x4481d8,
        rtf: Math.round(_0x126573 * 1000) / 1000,
        rssMB: _0x2a8f55,
        loadMs: _0x10e805,
        ...(_0x4481d8
          ? {
              reason: _0x4481d8,
              measured: _0x4787ad,
            }
          : {}),
      });
    } else if (_0x451d0f.op === "failed") {
      _0x1782ce("engine", String(_0x451d0f.error || "failed").slice(0, 200), {
        loadMs: _0x10e805,
      });
    }
  });
  _0x5b0cb9.on("exit", (_0x147dd8) =>
    _0x1782ce("engine", "process exited " + _0x147dd8, {
      loadMs: _0x10e805,
    }),
  );
  _0x5b0cb9.postMessage({
    op: "init",
    modelDir: _0x2cc995.modelDir,
    numThreads: 1,
    silenceMs: 600,
  });
  return {
    result: _0x52e92f,
    cancel: () =>
      _0x1782ce("engine", "cancelled", {
        loadMs: _0x10e805,
      }),
  };
}
export const LOCAL_ASR_TIMINGS = {
  LOAD_TIMEOUT_MS: LOCAL_ASR_LOAD_TIMEOUT_MS,
  IDLE_UNLOAD_MS: 60000,
  FAILED_RETRY_MS: 60000,
  TAKEOVER_START_TOL_MS: 300,
  DECODE_STALL_MS: 5000,
};
