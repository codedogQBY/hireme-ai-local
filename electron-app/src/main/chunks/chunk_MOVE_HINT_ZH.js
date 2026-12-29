const MOVE_HINT_ZH = {
  audio:
    "请先把即答侠移到「应用程序」文件夹再使用，否则录不到电脑声音（系统权限不会生效）。",
  screen:
    "请先把即答侠移到「应用程序」文件夹再使用，否则截不了屏（系统权限不会生效）。",
  where: "在主窗口顶部点「移到「应用程序」文件夹」即可。",
};
export function permissionGuideDetail(_0x514f1e, _0x25a235, _0x33ac65) {
  if (_0x33ac65) {
    return (
      "" + MOVE_HINT_ZH[_0x25a235] + MOVE_HINT_ZH.where + "\n\n" + _0x514f1e
    );
  } else {
    return _0x514f1e;
  }
}
const MOVE_HINT_AUDIO_EN =
  "Move HireMe AI to the Applications folder first, or it can't record your computer's audio (the system permission won't take effect).";
export function sessionAudioHint(_0x543447, _0x13ace9, _0x3f8dc8) {
  if (!_0x3f8dc8) {
    return _0x543447;
  }
  return (
    (_0x13ace9 === "en" ? MOVE_HINT_AUDIO_EN : MOVE_HINT_ZH.audio) +
    " " +
    _0x543447
  );
}
export function createHighCpuDetector(_0x16cece = {}) {
  const _0x21e8ed = _0x16cece.thresholdPct ?? 80;
  const _0x57208f = _0x16cece.minSamples ?? 2;
  const _0x2e68b4 = new Map();
  return (_0x284960) => {
    const _0xc7c0dd = new Set();
    const _0x181dac = [];
    for (const _0xa9dce2 of _0x284960) {
      if (!_0xa9dce2 || !Number.isInteger(_0xa9dce2.pid)) {
        continue;
      }
      _0xc7c0dd.add(_0xa9dce2.pid);
      const _0x36b169 =
        Number.isFinite(_0xa9dce2.pct) && _0xa9dce2.pct > _0x21e8ed
          ? (_0x2e68b4.get(_0xa9dce2.pid) || 0) + 1
          : 0;
      if (_0x36b169 === 0) {
        _0x2e68b4.delete(_0xa9dce2.pid);
        continue;
      }
      _0x2e68b4.set(_0xa9dce2.pid, _0x36b169);
      if (_0x36b169 === _0x57208f) {
        _0x181dac.push({
          pid: _0xa9dce2.pid,
          type: String(_0xa9dce2.type),
          pct: Math.round(_0xa9dce2.pct),
          samples: _0x36b169,
        });
      }
    }
    for (const _0x52a3cc of [..._0x2e68b4.keys()]) {
      if (!_0xc7c0dd.has(_0x52a3cc)) {
        _0x2e68b4.delete(_0x52a3cc);
      }
    }
    return _0x181dac;
  };
}
export function updateErrorCode(_0x3ec18d) {
  const _0x1a9fa8 = _0x3ec18d;
  const _0x52441d =
    typeof _0x1a9fa8?.code === "string"
      ? _0x1a9fa8.code
      : typeof _0x1a9fa8?.code === "number"
        ? String(_0x1a9fa8.code)
        : "";
  if (/^[A-Za-z0-9_.-]{1,48}$/.test(_0x52441d)) {
    return _0x52441d;
  }
  const _0x13afd3 =
    typeof _0x1a9fa8?.message === "string"
      ? _0x1a9fa8.message
      : typeof _0x3ec18d === "string"
        ? _0x3ec18d
        : "";
  if (/read-only volume/i.test(_0x13afd3)) {
    return "READ_ONLY_VOLUME";
  }
  if (/signature|not signed/i.test(_0x13afd3)) {
    return "CODE_SIGNATURE";
  }
  if (/sha512 checksum mismatch|checksum/i.test(_0x13afd3)) {
    return "CHECKSUM";
  }
  const _0x1a016e = /net::(ERR_[A-Z0-9_]+)/.exec(_0x13afd3);
  if (_0x1a016e) {
    return _0x1a016e[1];
  }
  const _0xd3a280 = /(?:HttpError|status(?: code)?):? (\d{3})\b/i.exec(
    _0x13afd3,
  );
  if (_0xd3a280) {
    return "HTTP_" + _0xd3a280[1];
  }
  const _0x22a27e =
    /\b(ENOSPC|ENOENT|EACCES|EPERM|EROFS|EBUSY|EEXIST|EIO|ETIMEDOUT|ECONNRESET|ECONNREFUSED|ENOTFOUND|EAI_AGAIN)\b/.exec(
      _0x13afd3,
    );
  if (_0x22a27e) {
    return _0x22a27e[1];
  }
  if (_0x13afd3) {
    return "OTHER";
  } else {
    return "UNKNOWN";
  }
}
