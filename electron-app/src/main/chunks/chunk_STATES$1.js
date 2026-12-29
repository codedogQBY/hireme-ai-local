import { PAYERS, isEpochS, pauseTextOrNull } from "./chunk_PAYERS.js";
const STATES$1 = ["paid", "due", "paused"];
const numOrNull = (_0x4e3a9f) => {
  if (typeof _0x4e3a9f === "number" && Number.isFinite(_0x4e3a9f)) {
    return _0x4e3a9f;
  }
  return null;
};
const boolOrNull = (_0x1c8c0f) => {
  if (typeof _0x1c8c0f === "boolean") {
    return _0x1c8c0f;
  }
  return null;
};
export function parseBilling(_0x263baf) {
  if (!_0x263baf || typeof _0x263baf !== "object") {
    return null;
  }
  const _0xd3c66a = _0x263baf;
  if (_0xd3c66a.rule !== "per30") {
    return null;
  }
  const _0x4b6345 = _0xd3c66a.runId;
  if (
    typeof _0x4b6345 !== "number" ||
    !Number.isSafeInteger(_0x4b6345) ||
    _0x4b6345 <= 0
  ) {
    return null;
  }
  if (
    !isEpochS(_0xd3c66a.startedAt) ||
    !isEpochS(_0xd3c66a.blockEndsAt) ||
    !isEpochS(_0xd3c66a.serverNow)
  ) {
    return null;
  }
  if (_0xd3c66a.blockEndsAt <= _0xd3c66a.startedAt) {
    return null;
  }
  const _0x19b6ed = _0xd3c66a.block;
  if (
    typeof _0x19b6ed !== "number" ||
    !Number.isSafeInteger(_0x19b6ed) ||
    _0x19b6ed < 1
  ) {
    return null;
  }
  if (
    typeof _0xd3c66a.state !== "string" ||
    !STATES$1.includes(_0xd3c66a.state)
  ) {
    return null;
  }
  let _0xc7cdb2 = null;
  if (_0xd3c66a.warnAt !== null && _0xd3c66a.warnAt !== undefined) {
    if (
      !isEpochS(_0xd3c66a.warnAt) ||
      _0xd3c66a.warnAt > _0xd3c66a.blockEndsAt
    ) {
      return null;
    }
    _0xc7cdb2 = _0xd3c66a.warnAt;
  }
  let _0x1485ff = null;
  if (_0xd3c66a.next && typeof _0xd3c66a.next === "object") {
    const _0x3e8871 = _0xd3c66a.next;
    _0x1485ff = {
      payer:
        typeof _0x3e8871.payer === "string" && PAYERS.includes(_0x3e8871.payer)
          ? _0x3e8871.payer
          : null,
      cost: numOrNull(_0x3e8871.cost),
      tier: typeof _0x3e8871.tier === "string" ? _0x3e8871.tier : null,
      canPay: typeof _0x3e8871.canPay === "boolean" ? _0x3e8871.canPay : null,
      slotsLeft: numOrNull(_0x3e8871.slotsLeft),
      credits: numOrNull(_0x3e8871.credits),
      drop: boolOrNull(_0x3e8871.drop),
      slot: boolOrNull(_0x3e8871.slot),
    };
  }
  const _0x2e8f12 = numOrNull(_0xd3c66a.recheckSec);
  const _0x13532b = _0xd3c66a.state === "paused";
  return {
    rule: "per30",
    runId: _0x4b6345,
    segment:
      typeof _0xd3c66a.segment === "number" &&
      Number.isSafeInteger(_0xd3c66a.segment) &&
      _0xd3c66a.segment >= 0
        ? _0xd3c66a.segment
        : null,
    startedAt: _0xd3c66a.startedAt,
    block: _0x19b6ed,
    blockEndsAt: _0xd3c66a.blockEndsAt,
    warnAt: _0xc7cdb2,
    state: _0xd3c66a.state,
    payer:
      typeof _0xd3c66a.payer === "string" && PAYERS.includes(_0xd3c66a.payer)
        ? _0xd3c66a.payer
        : null,
    warn: _0xd3c66a.warn === true,
    serverNow: _0xd3c66a.serverNow,
    next: _0x1485ff,
    recheckSec: _0x2e8f12 !== null && _0x2e8f12 > 0 ? _0x2e8f12 : null,
    pauseText: _0x13532b ? pauseTextOrNull(_0xd3c66a.pauseText) : null,
    pauseTextEn: _0x13532b ? pauseTextOrNull(_0xd3c66a.pauseTextEn) : null,
  };
}
export function parseRenewal(_0x3aedfa) {
  if (!_0x3aedfa || typeof _0x3aedfa !== "object") {
    return null;
  }
  const { at: _0xb4b6b2, cost: _0xb2a796, serverNow: _0x2b9647 } = _0x3aedfa;
  if (
    !isEpochS(_0xb4b6b2) ||
    !isEpochS(_0x2b9647) ||
    typeof _0xb2a796 !== "number" ||
    !Number.isFinite(_0xb2a796) ||
    _0xb2a796 <= 0
  ) {
    return null;
  }
  return {
    at: _0xb4b6b2,
    cost: _0xb2a796,
    serverNow: _0x2b9647,
  };
}
