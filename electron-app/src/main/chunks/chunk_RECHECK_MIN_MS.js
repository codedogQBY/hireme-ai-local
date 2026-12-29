const RECHECK_MIN_MS = 30000;
let recheck = null;
let recheckMinMs = RECHECK_MIN_MS;
let lastRecheckAt = null;
export function setProxyTlsRecheck(_0x1a252b, _0x13b37e = RECHECK_MIN_MS) {
  recheck = _0x1a252b;
  recheckMinMs = _0x13b37e;
}
export function recheckNow() {
  if (!recheck) {
    return;
  }
  const _0xe3d1e = process.uptime() * 1000;
  if (lastRecheckAt !== null && _0xe3d1e - lastRecheckAt < recheckMinMs) {
    return;
  }
  lastRecheckAt = _0xe3d1e;
  console.warn(
    "[ProxyTls] strict rejection: asking the server for the current mode",
  );
  try {
    Promise.resolve(recheck()).catch(() => {});
  } catch {}
}
export const PROBE_TIMEOUT_MS = 1500;
export function displayOf(_0xd7174e, _0x220c15) {
  if (!_0xd7174e) {
    return {
      text: "",
      actionable: false,
      cluster: null,
    };
  }
  if (_0xd7174e.kind === "me") {
    return {
      text: "me",
      actionable: false,
      cluster: null,
    };
  }
  if (_0xd7174e.kind === "unknown") {
    return {
      text: "?",
      actionable: false,
      cluster: null,
    };
  }
  const _0x1e4000 = _0x220c15(_0xd7174e.cluster) ?? "?";
  if (_0xd7174e.conf === "high") {
    return {
      text: _0x1e4000,
      actionable: true,
      cluster: _0xd7174e.cluster,
    };
  } else {
    return {
      text: _0x1e4000 + "?",
      actionable: false,
      cluster: _0xd7174e.cluster,
    };
  }
}
