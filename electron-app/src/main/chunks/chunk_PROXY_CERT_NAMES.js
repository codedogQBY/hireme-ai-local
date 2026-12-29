import { path, userDataDir } from "./chunk_electron.js";
import {
  LEGACY_SOLVE_SHOTS_OWNER,
  OWNER_FILE,
  UNREADABLE,
  claimRemoves,
  decideAccountClaim,
  fs,
  resets,
} from "./chunk_fs.js";
export const PROXY_CERT_NAMES = ["ai.interviewasssistant.com"];
export function writeFileAtomicSync(_0x423db0, _0xef0322) {
  const _0x5edde4 = _0x423db0 + ".tmp";
  let _0x3483ad = null;
  try {
    _0x3483ad = fs.openSync(_0x5edde4, "w");
    fs.writeFileSync(_0x3483ad, _0xef0322);
    try {
      fs.fsyncSync(_0x3483ad);
    } catch {}
    fs.closeSync(_0x3483ad);
    _0x3483ad = null;
  } catch (_0x30b50f) {
    if (_0x3483ad !== null) {
      try {
        fs.closeSync(_0x3483ad);
      } catch {}
    }
    try {
      fs.unlinkSync(_0x5edde4);
    } catch {}
    throw _0x30b50f;
  }
  for (let _0x403403 = 0; _0x403403 < 4; _0x403403++) {
    try {
      fs.renameSync(_0x5edde4, _0x423db0);
      return;
    } catch {
      if (_0x403403 < 3) {
        try {
          Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 30);
        } catch {}
      }
    }
  }
  try {
    fs.unlinkSync(_0x5edde4);
  } catch {}
  fs.writeFileSync(_0x423db0, _0xef0322);
}
const USER_DATA_ITEMS = {
  "hotword-cache.json": {
    scope: "account",
    kind: "derived",
  },
  "solve-shots": {
    scope: "account",
    kind: "local",
    dir: true,
  },
  "asr-token-cache.json": {
    scope: "namespaced",
  },
  "proxy-tls-mode.json": {
    scope: "namespaced",
  },
  "customapi-permit.json": {
    scope: "namespaced",
  },
  sessions: {
    scope: "namespaced",
  },
  "pending-mic-uploads.json": {
    scope: "namespaced",
  },
  voiceprints: {
    scope: "namespaced",
  },
  "auth.json": {
    scope: "credential",
  },
  [OWNER_FILE]: {
    scope: "scope",
  },
  [LEGACY_SOLVE_SHOTS_OWNER]: {
    scope: "legacy",
  },
  "overlay-prefs.json": {
    scope: "device",
  },
  "clickthrough-prefs.json": {
    scope: "device",
  },
  "antiswitch-prefs.json": {
    scope: "device",
  },
  "save-recording-prefs.json": {
    scope: "device",
  },
  "diagnostic-prefs.json": {
    scope: "device",
  },
  "disguise-prefs.json": {
    scope: "device",
  },
  "mac-wayback.json": {
    scope: "device",
  },
  "app-location-prefs.json": {
    scope: "device",
  },
  "dup-install-prefs.json": {
    scope: "device",
  },
  "api-route.json": {
    scope: "device",
  },
  "connect-failures.json": {
    scope: "device",
  },
  "renderer-pids.json": {
    scope: "device",
  },
  "hireme-asr.log": {
    scope: "diagnostic",
  },
  "hireme-stealth.log": {
    scope: "diagnostic",
  },
  "hireme-customapi.log": {
    scope: "diagnostic",
  },
  "agent-audit": {
    scope: "diagnostic",
  },
  recordings: {
    scope: "user-files",
  },
  "local-asr": {
    scope: "device",
  },
  "local-asr.off": {
    scope: "device",
  },
  "pending-recordings": {
    scope: "namespaced",
  },
  "local-asr-offer.json": {
    scope: "device",
  },
};
let replacedOwner = "";
function accountScopeEvidenceIn(_0x4d301e) {
  const _0x34fc6c = readOwner(path.join(_0x4d301e, OWNER_FILE));
  return {
    formerOwner: replacedOwner,
    legacyLogin:
      _0x34fc6c && _0x34fc6c !== UNREADABLE && _0x34fc6c.legacyLogin
        ? _0x34fc6c.uid
        : "",
  };
}
function readOwner(_0x306c31) {
  let _0x16c0d8;
  try {
    _0x16c0d8 = fs.readFileSync(_0x306c31, "utf-8");
  } catch (_0x376e80) {
    if (_0x376e80?.code === "ENOENT") {
      return null;
    } else {
      return UNREADABLE;
    }
  }
  try {
    const _0x109305 = JSON.parse(_0x16c0d8);
    const _0x1dc6e0 = _0x109305?.uid;
    if (typeof _0x1dc6e0 === "string" && _0x1dc6e0) {
      return {
        uid: _0x1dc6e0,
        legacyLogin: _0x109305.legacyLogin === true,
      };
    } else {
      return UNREADABLE;
    }
  } catch {
    return UNREADABLE;
  }
}
function readLegacyLabel(_0x2e8c64) {
  try {
    return fs.readFileSync(_0x2e8c64, "utf-8");
  } catch {
    return null;
  }
}
function removeItem(_0x190f19, _0x4d80a9) {
  try {
    if (_0x4d80a9) {
      fs.rmSync(_0x190f19, {
        recursive: true,
        force: true,
      });
    } else if (fs.existsSync(_0x190f19)) {
      fs.unlinkSync(_0x190f19);
    }
  } catch (_0x4a8486) {
    console.warn(
      "[AccountScope] could not remove",
      _0x190f19,
      _0x4a8486?.message,
    );
  }
}
function removeAccountItems(_0x6cb42d, _0x3a370f) {
  for (const [_0x5d84bd, _0x23dca7] of Object.entries(USER_DATA_ITEMS)) {
    if (
      _0x23dca7.scope === "account" &&
      claimRemoves(_0x3a370f, _0x23dca7.kind)
    ) {
      removeItem(path.join(_0x6cb42d, _0x5d84bd), _0x23dca7.dir);
    }
  }
}
function claimAccountScopeIn(
  _0x5b2fa0,
  _0x146c2b,
  _0x2c8908,
  _0x39de00 = false,
) {
  const _0x596134 = path.join(_0x5b2fa0, OWNER_FILE);
  const _0x32e7ae = path.join(_0x5b2fa0, LEGACY_SOLVE_SHOTS_OWNER);
  const _0x71f74e = readOwner(_0x596134);
  const _0x2a2e6d = _0x71f74e && _0x71f74e !== UNREADABLE ? _0x71f74e.uid : "";
  const _0x5b7d80 = _0x71f74e === null && _0x39de00 ? _0x146c2b : "";
  const _0x3f59f0 =
    _0x71f74e === UNREADABLE
      ? "clear"
      : decideAccountClaim({
          owner: _0x2a2e6d,
          uid: _0x146c2b,
          legacyLogin: _0x5b7d80,
          legacyLabel: readLegacyLabel(_0x32e7ae),
          ownerLabel: null,
          label: _0x2c8908,
        });
  if (_0x3f59f0 !== "keep") {
    replacedOwner =
      _0x3f59f0 === "clear" && _0x2a2e6d && _0x2a2e6d !== _0x146c2b
        ? _0x2a2e6d
        : "";
  }
  if (_0x3f59f0 === "clear" || _0x3f59f0 === "migrate") {
    removeAccountItems(_0x5b2fa0, _0x3f59f0);
    for (const _0x250911 of resets) {
      _0x250911();
    }
    console.log(
      "[AccountScope] " +
        _0x3f59f0 +
        ": " +
        (_0x3f59f0 === "clear"
          ? "every per-account item"
          : "server-backed items of unowned data") +
        " removed",
    );
  }
  if (_0x3f59f0 !== "keep") {
    try {
      if (_0x146c2b) {
        fs.mkdirSync(_0x5b2fa0, {
          recursive: true,
        });
        writeFileAtomicSync(
          _0x596134,
          JSON.stringify(
            _0x5b7d80 && _0x3f59f0 === "migrate"
              ? {
                  uid: _0x146c2b,
                  legacyLogin: true,
                }
              : {
                  uid: _0x146c2b,
                },
          ),
        );
      } else {
        removeItem(_0x596134);
      }
    } catch (_0x3f84ad) {
      console.warn(
        "[AccountScope] owner not recorded, removing the per-account data:",
        _0x3f84ad?.message,
      );
      removeAccountItems(_0x5b2fa0, "clear");
    }
  }
  removeItem(_0x32e7ae);
  return _0x3f59f0;
}
export function claimAccountScope(_0x3d0b04, _0x4535ce, _0x5d7e42 = false) {
  return claimAccountScopeIn(userDataDir, _0x3d0b04, _0x4535ce, _0x5d7e42);
}
export function accountScopeEvidence() {
  return accountScopeEvidenceIn(userDataDir);
}
