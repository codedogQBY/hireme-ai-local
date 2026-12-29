import { ALLOWED_HOST_SUFFIX, primaryDeadKind } from "./chunk_layersOf.js";
import OpenAI from "openai";
export { OpenAI };
function wasDeadReusedSocket(_0x1d5c8c) {
  let _0x390c62 = _0x1d5c8c;
  for (
    let _0x36311f = 0;
    _0x36311f < 4 && _0x390c62 && typeof _0x390c62 === "object";
    _0x36311f++
  ) {
    if (_0x390c62.deadReusedSocket === true) {
      return true;
    }
    _0x390c62 = _0x390c62.cause;
  }
  return false;
}
const SOFT_STRIKES_TO_DEAD = 2;
let primaryBase = "";
let primaryDead = false;
let softStrikes = 0;
let configured = false;
let stats = null;
function tell(_0xd915af) {
  try {
    if (stats) {
      _0xd915af(stats);
    }
  } catch {}
}
function normalize(_0x28bb68) {
  const _0x434398 =
    typeof _0x28bb68?.url === "string" ? _0x28bb68.url.trim() : "";
  if (!_0x434398) {
    return "";
  }
  try {
    const _0x289567 = new URL(_0x434398);
    if (_0x289567.protocol !== "https:") {
      return "";
    }
    if (_0x289567.username || _0x289567.password) {
      return "";
    }
    if (!_0x289567.hostname.toLowerCase().endsWith(ALLOWED_HOST_SUFFIX)) {
      return "";
    }
    return (_0x289567.origin + _0x289567.pathname).replace(/\/+$/, "");
  } catch {
    return "";
  }
}
export function setAiPrimary(_0x2abbb8, _0x234afe) {
  configured = true;
  primaryBase = normalize(_0x2abbb8);
  primaryDead = false;
  softStrikes = 0;
  stats = _0x234afe || null;
  if (primaryBase) {
    tell((_0x24d6d7) => _0x24d6d7.primarySet());
    console.log("[AiRoute] primary AI endpoint: " + primaryBase);
  } else if (_0x2abbb8?.url) {
    console.warn(
      "[AiRoute] delivered aiPrimary rejected (must be https under our own domain)",
    );
  }
}
export function seedAiPrimaryIfUnset(_0x5376b7) {
  if (configured) {
    return;
  }
  setAiPrimary(_0x5376b7);
}
export function adoptAiPrimary(_0x18ba56) {
  if (!primaryBase && normalize(_0x18ba56)) {
    setAiPrimary(_0x18ba56, stats);
  }
}
export function aiPrimaryBase() {
  if (primaryDead) {
    return "";
  } else {
    return primaryBase;
  }
}
export function normalizeAiPrimaryUrl(_0xb980ed) {
  return normalize({
    url: _0xb980ed,
  });
}
export function installProbedAiPrimary(_0x1b1a0c, _0x3c7a9f) {
  if (primaryDead) {
    return "dead";
  }
  if (primaryBase !== _0x3c7a9f) {
    return "changed";
  }
  const _0x4959e8 =
    _0x1b1a0c === ""
      ? ""
      : normalize({
          url: _0x1b1a0c,
        });
  if (_0x1b1a0c !== "" && !_0x4959e8) {
    return "invalid";
  }
  if (_0x4959e8 === primaryBase) {
    return "unchanged";
  }
  configured = true;
  primaryBase = _0x4959e8;
  softStrikes = 0;
  if (_0x4959e8) {
    tell((_0x4b2a8e) => _0x4b2a8e.primarySet());
    console.log("[AiRoute] primary AI endpoint (probe): " + _0x4959e8);
    return "installed";
  }
  console.log(
    "[AiRoute] primary AI endpoint cleared (probe: the proxy is faster)",
  );
  return "cleared";
}
function markAiPrimaryDead(_0x1ab309, _0x507389) {
  if (!primaryBase || primaryDead) {
    return;
  }
  primaryDead = true;
  tell((_0x46e0d4) => _0x46e0d4.primaryDead(_0x507389));
  console.warn(
    "[AiRoute] primary AI endpoint disabled for this session (" +
      _0x507389 +
      "): " +
      _0x1ab309,
  );
}
export function reportAiPrimaryFailure(
  _0x7dea8c,
  _0x1c4246 = "",
  _0xf0f6dc = primaryBase,
) {
  if (!primaryBase) {
    return;
  }
  if (primaryDead || _0xf0f6dc !== primaryBase) {
    return tell((_0x502b0d) => _0x502b0d.primaryResult("failed"));
  }
  const _0x1ed277 = _0x7dea8c?.status;
  const _0x2a1545 = (
    "" +
    _0x1c4246 +
    (typeof _0x1ed277 === "number" ? _0x1ed277 + " " : "") +
    (_0x7dea8c?.message || _0x7dea8c)
  ).slice(0, 160);
  if (_0x1ed277 === 402 || _0x1ed277 === 429 || _0x1ed277 === 413) {
    tell((_0xb2506a) => _0xb2506a.primaryResult("failed"));
    console.warn(
      "[AiRoute] primary answered " +
        _0x1ed277 +
        " (" +
        (_0x1ed277 === 413 ? "request too large" : "user-level") +
        ", primary stays on): " +
        _0x2a1545,
    );
    return;
  }
  const _0x7c9f79 =
    typeof _0x1ed277 === "number"
      ? _0x1ed277 >= 500 || _0x1ed277 === 404 || _0x1ed277 === 405
      : _0x7dea8c instanceof OpenAI.APIConnectionError &&
        !(_0x7dea8c instanceof OpenAI.APIConnectionTimeoutError) &&
        !wasDeadReusedSocket(_0x7dea8c);
  if (_0x7c9f79) {
    tell((_0x2664e1) => _0x2664e1.primaryResult("failed"));
    return markAiPrimaryDead(_0x2a1545, primaryDeadKind(_0x7dea8c, _0x1ed277));
  }
  softStrikes++;
  tell((_0x4e3090) => _0x4e3090.primaryResult("soft"));
  if (softStrikes >= SOFT_STRIKES_TO_DEAD) {
    return markAiPrimaryDead(
      softStrikes + " failures in a row, last: " + _0x2a1545,
      primaryDeadKind(_0x7dea8c, _0x1ed277),
    );
  }
  console.warn(
    "[AiRoute] primary attempt failed (" +
      softStrikes +
      "/" +
      SOFT_STRIKES_TO_DEAD +
      ", primary stays on): " +
      _0x2a1545,
  );
}
export function reportAiPrimaryOk(_0x3b474d = primaryBase) {
  if (_0x3b474d === primaryBase) {
    softStrikes = 0;
  }
  if (primaryBase) {
    tell((_0x2eba48) => _0x2eba48.primaryResult("ok"));
  }
}
