import {
  failureProbeAllowed,
  hostOf,
  pathForLog,
} from "./chunk_FAILURE_PROBE_MIN_GAP_MS.js";
import {
  TIMED_OUT,
  chooseBase,
  initialBase,
  mayRetryOnOtherBase,
  ranOutOfTime,
  reprobeDelayMs,
} from "./chunk_REPROBE_PRIMARY_MS.js";
import {
  LAUNCH_DIRECT_AFTER_MS,
  PROXY_LOOKUP_MS,
  RESUME_RETRY_DELAYS_MS,
  describeNetError,
} from "./chunk_RESUME_RETRY_DELAYS_MS.js";
const PROBE_PATH = "/api/version";
const PROBE_TIMEOUT_MS$1 = 4000;
const REPROBE_BUSY_DELAY_MS = 300000;
const RESUME_PROBE_DELAY_MS = 5000;
export function rewriteToBase(_0x38cb60, _0x4c5088, _0x2c7055) {
  if (!_0x2c7055.failover || typeof _0x38cb60 !== "string") {
    return _0x38cb60;
  }
  let _0x5b9cde;
  let _0x160668;
  try {
    _0x5b9cde = new URL(_0x38cb60);
    _0x160668 = new URL(_0x4c5088);
  } catch {
    return _0x38cb60;
  }
  if (_0x5b9cde.protocol !== "https:" && _0x5b9cde.protocol !== "wss:") {
    return _0x38cb60;
  }
  if (_0x5b9cde.username || _0x5b9cde.password || _0x5b9cde.port) {
    return _0x38cb60;
  }
  const _0x496d01 = _0x5b9cde.hostname.toLowerCase().replace(/^www\./, "");
  if (_0x496d01 === _0x160668.hostname) {
    return _0x38cb60;
  }
  const _0x2b929e = _0x2c7055.candidates.some((_0x5bb3b0) => {
    try {
      return new URL(_0x5bb3b0).hostname === _0x496d01;
    } catch {
      return false;
    }
  });
  if (!_0x2b929e) {
    return _0x38cb60;
  }
  _0x5b9cde.hostname = _0x160668.hostname;
  return _0x5b9cde.toString();
}
const PROBE_SILENT = "probe_timeout";
const MOVED = Symbol("moved");
export function createApiBaseClient(_0x1793e9, _0x30b17b) {
  let _0x59fb0e = _0x1793e9.candidates[0];
  try {
    _0x59fb0e = initialBase(_0x1793e9, _0x30b17b.loadState(), _0x30b17b.now());
  } catch {}
  let _0x49f525 = null;
  let _0x27f47c = -Infinity;
  let _0x3a9091 = -Infinity;
  let _0x7e98d6 = null;
  let _0x5ea86b = false;
  let _0x17e33a;
  const _0x27a981 = new Set();
  let _0x5c2eaa = false;
  let _0x392f7e = "unknown";
  const _0x495958 = new Set();
  const _0x40769d = new Set();
  let _0x3dcaae = [];
  const _0x142733 = (_0x470aef, _0x32753e) =>
    `${_0x32753e ? "direct" : "system"} ` + _0x470aef;
  const _0x1e5d60 = (_0x3b4112, _0x1d2dd4, _0x5ca7be) => {
    if (_0x5ca7be && _0x30b17b.fetchDirect) {
      return _0x30b17b.fetchDirect(_0x3b4112, _0x1d2dd4);
    }
    return _0x30b17b.fetch(_0x3b4112, _0x1d2dd4);
  };
  function _0x28a848(_0x12dce7) {
    if (false) {
      _0x5f00a1(false);
    } else {
      try {
        _0x30b17b.onFailure?.(_0x12dce7);
      } catch {}
    }
  }
  function _0x4d480c(_0xb004d6) {
    _0x12110a().then((_0x3ad42a) =>
      _0x28a848({
        ..._0xb004d6,
        proxied: _0x3ad42a,
      }),
    );
  }
  function _0x4ed173(_0x31a840, _0x8e6a9b, _0x3162ed) {
    try {
      _0x30b17b.onContact?.(_0x31a840, pathForLog(_0x8e6a9b), _0x3162ed);
    } catch {}
  }
  function _0x12110a() {
    const _0x464e70 = _0x30b17b.proxied;
    if (!_0x464e70) {
      return Promise.resolve(null);
    }
    return new Promise((_0x1f3672) => {
      const _0xda6046 = _0x30b17b.setTimer(
        () => _0x1f3672(null),
        PROXY_LOOKUP_MS,
      );
      const _0x416763 = (_0x4fe0c6) => {
        _0x30b17b.clearTimer(_0xda6046);
        _0x1f3672(_0x4fe0c6);
      };
      _0x464e70(_0x1793e9.candidates[0]).then(_0x416763, () => _0x416763(null));
    });
  }
  function _0x5b3aa3(_0x2846c9) {
    try {
      _0x2846c9?.body?.cancel?.()?.catch?.(() => {});
    } catch {}
  }
  async function _0x5076ab(_0x29defe, _0x4cba11, _0x3e3015) {
    const _0x153431 = new AbortController();
    const _0x1de667 = _0x30b17b.setTimer(() => _0x153431.abort(), _0x3e3015);
    try {
      _0x5b3aa3(
        await _0x1e5d60(
          _0x29defe + PROBE_PATH,
          {
            method: "GET",
            cache: "no-store",
            signal: _0x153431.signal,
          },
          _0x4cba11,
        ),
      );
      return true;
    } catch (_0x25b9eb) {
      if (!_0x4cba11) {
        _0x392f7e = _0x153431.signal.aborted
          ? PROBE_SILENT
          : describeNetError(_0x25b9eb).code;
      }
      return false;
    } finally {
      _0x30b17b.clearTimer(_0x1de667);
    }
  }
  function _0x521f7d(
    _0x2d4735 = reprobeDelayMs(_0x1793e9, _0x59fb0e, _0x5c2eaa),
  ) {
    if (_0x7e98d6 !== null) {
      _0x30b17b.clearTimer(_0x7e98d6);
      _0x7e98d6 = null;
    }
    if (!_0x5ea86b || _0x2d4735 === null) {
      return;
    }
    const _0x3df6c9 = () => {
      _0x7e98d6 = null;
      if (_0x17e33a?.()) {
        _0x7e98d6 = _0x30b17b.setTimer(_0x3df6c9, REPROBE_BUSY_DELAY_MS);
        return;
      }
      _0x3de68c("reprobe");
    };
    _0x7e98d6 = _0x30b17b.setTimer(_0x3df6c9, _0x2d4735);
  }
  function _0xe8d758(_0x215af7, _0x434380, _0x13b64a, _0x5bde77) {
    const _0x1b163f = _0x59fb0e;
    const _0x5a27b1 = _0x5c2eaa;
    _0x59fb0e = chooseBase(_0x1793e9.candidates, _0x215af7, _0x59fb0e);
    if (_0x215af7.size > 0) {
      _0x5c2eaa = _0x5bde77;
    }
    if (_0x5c2eaa !== _0x5a27b1) {
      _0x30b17b.log(
        `[ApiBase] system proxy ${_0x5c2eaa ? "skipped: it does not reach us, a direct connection does" : "used again"} (` +
          _0x13b64a +
          ")",
      );
    }
    if (_0x59fb0e !== _0x1b163f) {
      _0x30b17b.log(
        "[ApiBase] " +
          hostOf(_0x1b163f) +
          " -> " +
          hostOf(_0x59fb0e) +
          " (" +
          _0x13b64a +
          ")",
      );
    }
    if (
      _0x215af7.size > 0 &&
      (_0x59fb0e !== _0x1b163f || _0x59fb0e !== _0x1793e9.candidates[0])
    ) {
      try {
        _0x30b17b.saveState({
          v: 1,
          base: _0x59fb0e,
          at: _0x30b17b.now(),
          reason: _0x13b64a,
        });
      } catch {}
    }
    if (_0x215af7.size > 0) {
      _0x3dcaae = [];
    }
    _0x521f7d(_0x3dcaae.shift());
    if (_0x215af7.size > 0) {
      for (const _0x2b3609 of [..._0x40769d]) {
        _0x2b3609(_0x434380);
      }
    }
    const _0x1b4b81 = (_0x315814) => {
      if (false) {
        _0x2a5cd1.error(
          "[Session] Failed to fetch server sessions:",
          _0x21665e,
        );
        return {
          sessions: _0x968fd0,
        };
      } else {
        try {
          _0x315814();
        } catch {}
      }
    };
    if (_0x5c2eaa !== _0x5a27b1) {
      for (const _0x1b5e0c of [..._0x495958]) {
        _0x1b4b81(() => _0x1b5e0c(_0x5c2eaa, _0x13b64a));
      }
    }
    if (_0x59fb0e !== _0x1b163f) {
      for (const _0x1b840a of [..._0x27a981]) {
        _0x1b4b81(() => _0x1b840a(_0x59fb0e, _0x1b163f, _0x13b64a));
      }
    }
  }
  function _0x3de68c(_0x45ac7c, _0xf7158d = {}) {
    if (!_0x1793e9.failover) {
      return Promise.resolve(_0x59fb0e);
    }
    if (_0x49f525) {
      return _0x49f525;
    }
    _0x49f525 = (async () => {
      const _0xaada6 = _0x1793e9.candidates[0];
      const _0x3306d1 = new Set();
      const _0x3475ab = new Set(
        _0xf7158d.currentFailed ? [_0x142733(_0x59fb0e, _0x5c2eaa)] : [],
      );
      let _0x509289 = false;
      const _0x3146d5 = async (
        _0x2b8660,
        _0x5ad601 = false,
        _0x46f439 = PROBE_TIMEOUT_MS$1,
      ) => {
        if (await _0x5076ab(_0x2b8660, _0x5ad601, _0x46f439)) {
          return true;
        }
        _0x3475ab.add(_0x142733(_0x2b8660, _0x5ad601));
        if (!_0x5ad601 && _0x392f7e === PROBE_SILENT) {
          _0x509289 = true;
        }
        return false;
      };
      if (
        _0xf7158d.keepCurrent &&
        (_0x5c2eaa || _0x59fb0e !== _0xaada6) &&
        (await _0x3146d5(_0x59fb0e, _0x5c2eaa))
      ) {
        if (_0x7e98d6 === null) {
          _0x521f7d();
        }
        return _0x59fb0e;
      }
      const _0x804110 = _0xf7158d.startedBy === "launch";
      const _0x4aa736 = {
        run: null,
        proxied: null,
        base: null,
        remembered: null,
      };
      const _0xe77d19 = () => {
        _0x4aa736.run ??= (async () => {
          if (!_0x30b17b.fetchDirect) {
            return;
          }
          _0x4aa736.proxied = await _0x12110a();
          if (!_0x4aa736.proxied) {
            return;
          }
          for (const _0x4321bb of _0x1793e9.candidates) {
            if (await _0x3146d5(_0x4321bb, true)) {
              _0x4aa736.base = _0x4321bb;
              return;
            }
          }
        })();
      };
      const _0x40b35c = _0x804110
        ? _0x30b17b.setTimer(() => {
            _0xe77d19();
            if (_0x59fb0e !== _0xaada6) {
              _0x4aa736.remembered = _0x3146d5(
                _0x59fb0e,
                false,
                PROBE_TIMEOUT_MS$1 - LAUNCH_DIRECT_AFTER_MS,
              );
            }
          }, LAUNCH_DIRECT_AFTER_MS)
        : null;
      for (
        let _0x52750e = 0;
        _0x52750e < _0x1793e9.candidates.length;
        _0x52750e++
      ) {
        const _0x6fba82 = _0x1793e9.candidates[_0x52750e];
        if (
          (_0x6fba82 !== _0x59fb0e || !(await _0x4aa736.remembered)) &&
          !(await _0x3146d5(_0x6fba82))
        ) {
          _0xe77d19();
          if (_0x804110 && _0x4aa736.base && !(await _0x4aa736.remembered)) {
            break;
          }
          continue;
        }
        _0x3306d1.add(_0x6fba82);
        if (_0x1793e9.candidates.indexOf(_0x59fb0e) < _0x52750e) {
          for (const _0x584a9d of _0x1793e9.candidates.slice(0, _0x52750e)) {
            if (await _0x3146d5(_0x584a9d)) {
              _0x3306d1.add(_0x584a9d);
              break;
            }
          }
        }
        break;
      }
      if (_0x40b35c !== null) {
        _0x30b17b.clearTimer(_0x40b35c);
      }
      if (_0x3306d1.size === 0) {
        await _0x4aa736.run;
      }
      if (
        _0x3306d1.size === 0 &&
        _0x4aa736.base &&
        !_0x5c2eaa &&
        !_0x509289 &&
        (await _0x3146d5(_0x59fb0e))
      ) {
        _0x3306d1.add(_0x59fb0e);
      }
      const _0x23b56d = _0x3306d1.size === 0 && _0x4aa736.base !== null;
      if (_0x4aa736.base !== null && _0x23b56d) {
        _0x3306d1.add(_0x4aa736.base);
      }
      _0xe8d758(_0x3306d1, _0x3475ab, _0x45ac7c, _0x23b56d);
      if (_0x3306d1.size === 0) {
        _0x28a848({
          path: "probe",
          startedBy: _0xf7158d.startedBy,
          code: _0x392f7e,
          proxied: _0x4aa736.proxied,
          direct: _0x4aa736.proxied === true,
        });
      }
      return _0x59fb0e;
    })().finally(() => {
      _0x49f525 = null;
    });
    return _0x49f525;
  }
  function _0x5cdb4a(_0x49459b, _0x362707) {
    return new Promise((_0x4de45d) => {
      const _0x12e81a = () => {
        _0x362707?.removeEventListener("abort", _0x12e81a);
        _0x4de45d();
      };
      _0x362707?.addEventListener("abort", _0x12e81a, {
        once: true,
      });
      _0x49459b.then(_0x12e81a, _0x12e81a);
    });
  }
  function _0x4093c7(_0x4de991, _0x55f087, _0x6eee66 = _0x5c2eaa, _0x342ee3) {
    if (_0x49f525) {
      return _0x49f525;
    }
    if (_0x55f087 !== _0x59fb0e || _0x6eee66 !== _0x5c2eaa) {
      return null;
    }
    const _0x3022c3 = _0x30b17b.now();
    const _0x59ae68 = _0x4de991 === TIMED_OUT;
    if (
      !failureProbeAllowed(
        _0x59ae68 ? Math.max(_0x27f47c, _0x3a9091) : _0x27f47c,
        _0x3022c3,
      )
    ) {
      return null;
    }
    if (_0x59ae68) {
      _0x3a9091 = _0x3022c3;
    } else {
      _0x27f47c = _0x3022c3;
    }
    return _0x3de68c("failure:" + _0x4de991, {
      startedBy: _0x342ee3,
      keepCurrent: _0x59ae68,
      currentFailed: !_0x59ae68 && _0x342ee3 !== undefined,
    });
  }
  function _0x3fe699(_0x4bb9af, _0x56729e = _0x59fb0e) {
    if (false) {
      if (this.pendingTimer) {
        _0x44c212(this.pendingTimer);
        this.pendingTimer = null;
      }
      this.lastSentAt = _0x22d4cd.now();
      const _0x89213c = this.tailScreen(this.lastText);
      this.send({
        text: _0x89213c,
      }).catch(() => {
        this.available = false;
      });
    } else {
      if (!_0x1793e9.failover) {
        return;
      }
      const { cls: _0x3309f8, code: _0x4b90df } = describeNetError(_0x4bb9af);
      if (_0x3309f8 !== "network") {
        return;
      }
      _0x4093c7(_0x4b90df, _0x56729e);
    }
  }
  function _0x3abdaa(_0x435f4d, _0x19d056, _0xe8a2f7) {
    return new Promise((_0x52e77f, _0x2f1dfc) => {
      let _0x1e6a54 = false;
      const _0x1c1c76 = (_0x241366) => {
        if (
          (_0x19d056 === _0x59fb0e && _0xe8a2f7 === _0x5c2eaa) ||
          !_0x241366.has(_0x142733(_0x19d056, _0xe8a2f7))
        ) {
          return;
        }
        _0x40769d.delete(_0x1c1c76);
        _0x1e6a54 = true;
        _0x52e77f(MOVED);
      };
      _0x40769d.add(_0x1c1c76);
      _0x435f4d
        .then((_0x1df652) => {
          if (_0x1e6a54) {
            _0x5b3aa3(_0x1df652);
          } else {
            _0x52e77f(_0x1df652);
          }
        }, _0x2f1dfc)
        .finally(() => {
          _0x40769d.delete(_0x1c1c76);
        });
    });
  }
  async function _0x24e96d(_0x2edda8, _0x10c599, _0xba85db) {
    if (typeof _0x2edda8 !== "string" || !_0x2edda8.startsWith("/")) {
      throw new TypeError("api path must start with /");
    }
    const _0x56c4ad = _0x59fb0e;
    const _0x293625 = _0x5c2eaa;
    const _0x3a3265 = _0x10c599?.signal ?? undefined;
    const _0x26e95e = (_0x10c599?.method || "GET").toUpperCase();
    const _0x41f00a = {
      path: pathForLog(_0x2edda8),
      method: _0x26e95e,
      automatic: _0xba85db?.automatic === true,
    };
    const _0x20ab48 = (_0x2c7d41, _0x330e36) => {
      const { cls: _0x3344df, code: _0x118ee4 } = describeNetError(_0x2c7d41);
      const _0x34b85d =
        _0x3344df === "called-off" && ranOutOfTime(_0x2c7d41, _0x3a3265);
      if (_0x3344df === "network" || _0x3344df === "local" || _0x34b85d) {
        _0x4d480c({
          ..._0x41f00a,
          code: _0x34b85d ? TIMED_OUT : _0x118ee4,
          direct: _0x330e36,
        });
      }
      return _0x2c7d41;
    };
    let _0x419923 = "no answer";
    try {
      const _0x19525b = _0x1e5d60(_0x56c4ad + _0x2edda8, _0x10c599, _0x293625);
      const _0x3f0b4e = await (mayRetryOnOtherBase(
        _0x26e95e,
        "network",
        _0xba85db,
      )
        ? _0x3abdaa(_0x19525b, _0x56c4ad, _0x293625)
        : _0x19525b);
      if (_0x3f0b4e !== MOVED) {
        _0x4ed173(_0x3f0b4e, _0x2edda8, _0x10c599);
        return _0x3f0b4e;
      }
    } catch (_0xaaeaea) {
      if (!_0x1793e9.failover) {
        throw _0xaaeaea;
      }
      if (ranOutOfTime(_0xaaeaea, _0x3a3265)) {
        _0x4093c7(TIMED_OUT, _0x56c4ad, _0x293625, _0x41f00a);
        throw _0x20ab48(_0xaaeaea, _0x293625);
      }
      if (_0x3a3265?.aborted) {
        throw _0x20ab48(_0xaaeaea, _0x293625);
      }
      const { cls: _0x586656, code: _0x2d704d } = describeNetError(_0xaaeaea);
      if (_0x586656 !== "network") {
        throw _0x20ab48(_0xaaeaea, _0x293625);
      }
      const _0x364f1e = _0x4093c7(_0x2d704d, _0x56c4ad, _0x293625, _0x41f00a);
      if (!mayRetryOnOtherBase(_0x26e95e, _0x586656, _0xba85db)) {
        throw _0x20ab48(_0xaaeaea, _0x293625);
      }
      if (_0x364f1e) {
        await _0x5cdb4a(_0x364f1e, _0x3a3265);
      }
      if (
        _0x3a3265?.aborted ||
        (_0x59fb0e === _0x56c4ad && _0x5c2eaa === _0x293625)
      ) {
        throw _0x20ab48(_0xaaeaea, _0x293625);
      }
      _0x419923 = _0x2d704d;
    }
    const _0x43496d = _0x59fb0e;
    const _0x510330 = _0x5c2eaa;
    _0x30b17b.log(
      "[ApiBase] " +
        _0x26e95e +
        " " +
        _0x41f00a.path +
        " sent again on " +
        hostOf(_0x43496d) +
        (_0x510330 ? " (direct)" : "") +
        " after " +
        _0x419923,
    );
    try {
      const _0x54e2ee = await _0x1e5d60(
        _0x43496d + _0x2edda8,
        _0x10c599,
        _0x510330,
      );
      _0x4ed173(_0x54e2ee, _0x2edda8, _0x10c599);
      return _0x54e2ee;
    } catch (_0x289843) {
      const { cls: _0x3d1787, code: _0xddcfe0 } = describeNetError(_0x289843);
      if (ranOutOfTime(_0x289843, _0x3a3265)) {
        _0x4093c7(TIMED_OUT, _0x43496d, _0x510330, _0x41f00a);
      } else if (!_0x3a3265?.aborted && _0x3d1787 === "network") {
        _0x4093c7(_0xddcfe0, _0x43496d, _0x510330, _0x41f00a);
      }
      throw _0x20ab48(_0x289843, _0x510330);
    }
  }
  return {
    config: _0x1793e9,
    base: () => _0x59fb0e,
    fetch: _0x24e96d,
    reportFailure: _0x3fe699,
    probe: (_0x486b13) => _0x3de68c(_0x486b13),
    onChange(_0x5e0f67) {
      _0x27a981.add(_0x5e0f67);
      return () => {
        _0x27a981.delete(_0x5e0f67);
      };
    },
    isDirect: () => _0x5c2eaa,
    onDirectChange(_0x5bd0c6) {
      _0x495958.add(_0x5bd0c6);
      return () => {
        _0x495958.delete(_0x5bd0c6);
      };
    },
    start(_0x20d291) {
      if (_0x5ea86b || !_0x1793e9.failover) {
        return;
      }
      _0x5ea86b = true;
      _0x17e33a = _0x20d291?.busy;
      _0x3de68c("launch", {
        startedBy: "launch",
      });
    },
    resumed() {
      if (!_0x5c2eaa) {
        return;
      }
      _0x3dcaae = [...RESUME_RETRY_DELAYS_MS];
      _0x521f7d(RESUME_PROBE_DELAY_MS);
    },
    stop() {
      _0x5ea86b = false;
      if (_0x7e98d6 !== null) {
        _0x30b17b.clearTimer(_0x7e98d6);
        _0x7e98d6 = null;
      }
    },
  };
}
