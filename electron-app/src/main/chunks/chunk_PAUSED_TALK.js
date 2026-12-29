const PAUSED_TALK = {
  PAUSED_MS: 60000,
  LOUD_SECS: 20,
  LOUD_RMS: 104,
  MAX_PER_START: 2,
};
export class PausedTalkGuard {
  pausedAt = 0;
  loudSecs = 0;
  shown = 0;
  paused(_0x2e39e0) {
    this.pausedAt = _0x2e39e0;
    this.loudSecs = 0;
  }
  resumed() {
    this.pausedAt = 0;
  }
  chunk(_0x379194, _0x12cac9) {
    if (
      !this.pausedAt ||
      this.shown >= PAUSED_TALK.MAX_PER_START ||
      !_0x379194.length
    ) {
      return false;
    }
    let _0x2dac90 = 0;
    for (let _0x58b3f4 = 0; _0x58b3f4 < _0x379194.length; _0x58b3f4++) {
      _0x2dac90 += _0x379194[_0x58b3f4] * _0x379194[_0x58b3f4];
    }
    if (Math.sqrt(_0x2dac90 / _0x379194.length) > PAUSED_TALK.LOUD_RMS) {
      this.loudSecs += _0x379194.length / 16000;
    }
    return (
      this.loudSecs >= PAUSED_TALK.LOUD_SECS &&
      _0x12cac9 - this.pausedAt >= PAUSED_TALK.PAUSED_MS
    );
  }
  markShown(_0x995b9d) {
    const _0x28c4c1 = {
      pausedSecs: Math.round((_0x995b9d - this.pausedAt) / 1000),
      loudSecs: Math.round(this.loudSecs),
    };
    this.shown++;
    this.pausedAt = 0;
    return _0x28c4c1;
  }
}
export function solverMetaOf(_0x24ee04) {
  try {
    const _0x58daad = _0x24ee04.solverLangMeta?.();
    if (_0x58daad) {
      return {
        solver: _0x58daad,
      };
    } else {
      return {};
    }
  } catch {
    return {};
  }
}
