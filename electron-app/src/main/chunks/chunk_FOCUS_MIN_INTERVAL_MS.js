import { parseBilling, parseRenewal } from "./chunk_STATES$1.js";
import {
  RECHECK_DEFAULT_SEC,
  RECHECK_MIN_SEC,
  RENEWAL_WARN_MS,
} from "./chunk_PAYERS.js";
import {
  AFTER_MARK_SEC,
  RECHECK_MAX_SEC,
  SOFT_RETRIES,
  SOFT_RETRY_MS,
} from "./chunk_RECHECK_MAX_SEC.js";
const FOCUS_MIN_INTERVAL_MS = 15000;
const EVENT_MIN_INTERVAL_MS = 2000;
const EMPTY_VIEW = {
  per30: false,
  runId: null,
  block: null,
  startedAtMs: null,
  blockEndsAtMs: null,
  state: null,
  notice: null,
  pause: null,
};
export class BillingCore {
  billing = null;
  renewal = null;
  offsetMs = 0;
  receivedAtMs = 0;
  sessionId = null;
  captures = 0;
  fired = new Set();
  retries = new Map();
  dismissed = new Set();
  answerPause = null;
  lastFetchAtMs = -Infinity;
  clock = null;
  get per30() {
    return this.billing !== null;
  }
  get current() {
    return this.billing;
  }
  get session() {
    return this.sessionId;
  }
  get hasRenewal() {
    return this.renewal !== null;
  }
  get serverOffsetMs() {
    return this.offsetMs;
  }
  newSession(_0x3fcc02, _0x2c0ccb, _0x4bf6de) {
    this.billing = null;
    this.renewal = null;
    this.offsetMs = 0;
    this.receivedAtMs = 0;
    this.sessionId = _0x3fcc02;
    this.captures = 0;
    this.fired.clear();
    this.retries.clear();
    this.dismissed.clear();
    this.answerPause = null;
    this.lastFetchAtMs = -Infinity;
    this.clock = null;
    return this.ingest("start", _0x2c0ccb, _0x4bf6de);
  }
  captureStarted(_0x6e8695) {
    if (_0x6e8695 == null || _0x6e8695 !== this.sessionId) {
      this.newSession(
        _0x6e8695 ?? null,
        {
          status: 0,
          body: null,
        },
        0,
      );
      this.captures = 1;
      return "other";
    }
    this.captures++;
    if (this.captures === 1) {
      return "first";
    } else {
      return "resume";
    }
  }
  ingest(_0x3a0026, _0x26f2e0, _0x5ac531) {
    const _0x2dd89d =
      typeof _0x26f2e0?.status === "number" ? _0x26f2e0.status : 0;
    const _0x45762b = _0x26f2e0?.body;
    if (
      _0x2dd89d >= 200 &&
      _0x2dd89d < 300 &&
      (_0x3a0026 === "start" ||
        (_0x3a0026 === "append" && _0x45762b?.renewal !== undefined))
    ) {
      const _0x4f46bd = parseRenewal(_0x45762b?.renewal);
      this.renewal = _0x4f46bd && {
        key: "renewal:" + _0x4f46bd.at,
        atMs: _0x5ac531 + (_0x4f46bd.at - _0x4f46bd.serverNow) * 1000,
        cost: _0x4f46bd.cost,
      };
    }
    if (_0x3a0026 === "suggest") {
      const _0x480da5 = parseBilling(_0x45762b?.billing);
      if (_0x480da5) {
        this.take(_0x480da5, _0x5ac531, _0x3a0026);
      }
    } else if (_0x2dd89d >= 200 && _0x2dd89d < 300) {
      this.take(parseBilling(_0x45762b?.billing), _0x5ac531, _0x3a0026);
    } else if (_0x2dd89d >= 400 && _0x2dd89d < 500) {
      if (_0x3a0026 === "heartbeat") {
        this.take(null, _0x5ac531, _0x3a0026);
      } else if (_0x3a0026 === "start") {
        this.take(parseBilling(_0x45762b?.billing), _0x5ac531, _0x3a0026);
      }
    }
    return this.per30;
  }
  take(_0x6fd56, _0x2f6aef, _0x5f008f) {
    if (!_0x6fd56) {
      this.billing = null;
      return;
    }
    if (this.billing && _0x6fd56.serverNow < this.billing.serverNow) {
      return;
    }
    const _0x3c4cc3 = this.billing ? this.offsetMs : null;
    const _0x5a1fc2 = this.clock;
    const _0x47fb2f =
      !!_0x5a1fc2 &&
      _0x5a1fc2.runId === _0x6fd56.runId &&
      _0x6fd56.segment !== null &&
      _0x5a1fc2.segment !== null &&
      _0x6fd56.segment !== _0x5a1fc2.segment;
    const _0x1e6d50 =
      _0x6fd56.state !== "paid" ||
      (_0x5f008f !== "append" &&
        _0x6fd56.startedAt >= _0x6fd56.serverNow - AFTER_MARK_SEC);
    if (!_0x47fb2f || !_0x1e6d50) {
      this.clock = {
        runId: _0x6fd56.runId,
        segment: _0x6fd56.segment,
        startedAt: _0x6fd56.startedAt,
      };
    }
    this.billing = _0x6fd56;
    this.offsetMs = _0x6fd56.serverNow * 1000 - _0x2f6aef;
    this.receivedAtMs = _0x2f6aef;
    if (_0x6fd56.state !== "paused" && this.answerPause) {
      const _0x2392bc =
        _0x3c4cc3 === null ? Infinity : _0x6fd56.serverNow * 1000 - _0x3c4cc3;
      if (_0x2392bc >= this.answerPause.atMs - 1000) {
        this.answerPause = null;
      }
    }
  }
  noteAnswerPause(_0xc1b625, _0x620a4b) {
    this.answerPause = {
      text: String(_0xc1b625 || "").trim(),
      atMs: _0x620a4b,
    };
  }
  noteAnswerServed() {
    this.answerPause = null;
  }
  dismiss(_0x1a00fc) {
    if (typeof _0x1a00fc === "string" && _0x1a00fc) {
      this.dismissed.add(_0x1a00fc);
    }
  }
  effectiveState() {
    if (!this.billing) {
      return null;
    }
    if (this.answerPause) {
      return "paused";
    } else {
      return this.billing.state;
    }
  }
  local(_0x2802a7) {
    return _0x2802a7 * 1000 - this.offsetMs;
  }
  nextHeartbeat(_0x28e89d) {
    const _0x353254 = this.billing;
    if (!_0x353254) {
      return null;
    }
    if (this.effectiveState() === "paused") {
      const _0x323426 = Math.min(
        RECHECK_MAX_SEC,
        Math.max(RECHECK_MIN_SEC, _0x353254.recheckSec ?? RECHECK_DEFAULT_SEC),
      );
      const _0x2946bf = Math.max(
        this.receivedAtMs,
        this.lastFetchAtMs,
        this.answerPause?.atMs ?? -Infinity,
      );
      return {
        atMs: Math.max(_0x28e89d, _0x2946bf + _0x323426 * 1000),
        key: "recheck",
        reason: "recheck",
      };
    }
    const _0x5719a2 = [];
    if (_0x353254.warnAt !== null) {
      _0x5719a2.push({
        key:
          "warn:" +
          _0x353254.runId +
          ":" +
          _0x353254.block +
          ":" +
          _0x353254.warnAt,
        serverS: _0x353254.warnAt,
        reason: "warn",
      });
    }
    _0x5719a2.push({
      key:
        "end:" +
        _0x353254.runId +
        ":" +
        _0x353254.block +
        ":" +
        _0x353254.blockEndsAt,
      serverS: _0x353254.blockEndsAt + AFTER_MARK_SEC,
      reason: "end",
    });
    let _0x159c6f = null;
    for (const _0x572ba0 of _0x5719a2) {
      if (_0x572ba0.serverS <= _0x353254.serverNow) {
        continue;
      }
      let _0x198c9b = this.local(_0x572ba0.serverS);
      if (this.fired.has(_0x572ba0.key)) {
        const _0xb437b0 = this.retries.get(_0x572ba0.key);
        if (
          !_0xb437b0 ||
          _0xb437b0.n > SOFT_RETRIES ||
          !Number.isFinite(_0xb437b0.atMs)
        ) {
          continue;
        }
        _0x198c9b = Math.max(_0x198c9b, _0xb437b0.atMs);
      }
      _0x198c9b = Math.max(_0x28e89d, _0x198c9b);
      if (!_0x159c6f || _0x198c9b < _0x159c6f.atMs) {
        _0x159c6f = {
          atMs: _0x198c9b,
          key: _0x572ba0.key,
          reason: _0x572ba0.reason,
        };
      }
    }
    return _0x159c6f;
  }
  markFetch(_0x11ea06, _0xd8e17e) {
    this.lastFetchAtMs = _0xd8e17e;
    if (_0x11ea06.startsWith("warn:") || _0x11ea06.startsWith("end:")) {
      this.fired.add(_0x11ea06);
      const _0x29d0a8 = this.retries.get(_0x11ea06);
      if (_0x29d0a8) {
        _0x29d0a8.atMs = Infinity;
      }
    }
  }
  fetchFailed(_0x112435, _0x53b14a) {
    if (!_0x112435.startsWith("warn:") && !_0x112435.startsWith("end:")) {
      return;
    }
    const _0x260f83 = this.retries.get(_0x112435) ?? {
      n: 0,
      atMs: 0,
    };
    _0x260f83.n++;
    _0x260f83.atMs = _0x53b14a + SOFT_RETRY_MS;
    this.retries.set(_0x112435, _0x260f83);
  }
  eventFetchAllowed(_0x15961d, _0x4be900) {
    if (!this.billing) {
      return false;
    }
    const _0x363c32 =
      _0x15961d === "focus" ? FOCUS_MIN_INTERVAL_MS : EVENT_MIN_INTERVAL_MS;
    return _0x4be900 - this.lastFetchAtMs >= _0x363c32;
  }
  view(_0x5cb2b6, _0xab855e, _0x3f88c0, _0x108158 = null) {
    const _0x308d79 = this.billing;
    if (!_0x308d79) {
      const _0x5abe4b = this.answerPause;
      if (_0x5abe4b) {
        return {
          ...EMPTY_VIEW,
          pause: {
            text: _0x5abe4b.text,
            block: null,
            cost: null,
            slot: false,
          },
        };
      }
      const _0x5b267b = this.renewal;
      const _0x36c75f =
        _0x5b267b &&
        _0x108158 !== null &&
        _0x108158 > _0x5cb2b6 &&
        _0x108158 >= _0x5b267b.atMs &&
        !this.dismissed.has(_0x5b267b.key);
      if (_0x36c75f) {
        return {
          ...EMPTY_VIEW,
          notice: {
            kind: "renewal",
            key: _0x5b267b.key,
            cost: _0x5b267b.cost,
            fromMs: _0x108158 - RENEWAL_WARN_MS,
            atMs: _0x108158,
          },
        };
      } else {
        return EMPTY_VIEW;
      }
    }
    const _0xe08d04 = this.effectiveState();
    const _0x139c5b = _0x308d79.next;
    const _0x4513c5 = _0x139c5b?.payer === "plan";
    const _0xafe765 = _0x139c5b?.cost ?? null;
    const _0x480251 = {
      per30: true,
      runId: _0x308d79.runId,
      block: _0x308d79.block,
      startedAtMs: this.local(this.clock?.startedAt ?? _0x308d79.startedAt),
      blockEndsAtMs: this.local(_0x308d79.blockEndsAt),
      state: _0xe08d04,
      notice: null,
      pause: null,
    };
    if (_0xe08d04 === "paused") {
      const _0x311117 =
        _0x308d79.state === "paused"
          ? _0x3f88c0 === "en"
            ? (_0x308d79.pauseTextEn ?? _0x308d79.pauseText)
            : (_0x308d79.pauseText ?? _0x308d79.pauseTextEn)
          : null;
      _0x480251.pause = {
        text: _0x311117 ?? this.answerPause?.text ?? null,
        block: _0x308d79.block,
        cost: _0xafe765,
        slot: _0x139c5b?.slot ?? _0x4513c5,
      };
      return _0x480251;
    }
    const _0x16f8c8 =
      _0x308d79.runId +
      ":" +
      (_0x308d79.segment ?? _0x308d79.startedAt) +
      ":" +
      _0x308d79.block;
    if (_0xe08d04 === "due") {
      const _0x33f065 = "due:" + _0x16f8c8;
      if (!this.dismissed.has(_0x33f065)) {
        _0x480251.notice = {
          kind: "due",
          key: _0x33f065,
          block: _0x308d79.block,
          cost: _0xafe765,
          slot: _0x4513c5,
        };
      }
      return _0x480251;
    }
    if (_0x308d79.warnAt !== null) {
      const _0x1559dc = _0x16f8c8;
      const _0x2ecece = this.local(_0x308d79.blockEndsAt);
      if (!this.dismissed.has(_0x1559dc) && _0x5cb2b6 < _0x2ecece) {
        const _0x4603a1 =
          _0x139c5b && typeof _0x139c5b.drop === "boolean"
            ? _0x139c5b.drop
            : _0x139c5b?.payer === "credits" &&
              _0x139c5b.tier === "flash" &&
              !!_0xab855e &&
              _0xab855e !== "flash";
        const _0x379ea3 =
          _0x139c5b?.canPay === false
            ? "cannotPay"
            : _0x4603a1
              ? "q2"
              : "normal";
        _0x480251.notice = {
          kind: "warn",
          key: _0x1559dc,
          variant: _0x379ea3,
          block: _0x308d79.block,
          cost: _0xafe765,
          slot: _0x4513c5,
          fromMs: this.local(_0x308d79.warnAt),
          untilMs: _0x2ecece,
        };
      }
    }
    return _0x480251;
  }
}
