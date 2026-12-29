const SILENT_TALK = {
  SILENT_MS: 60000,
  VOICE_SECS: 20,
  VOICE_WITHIN_MS: 150000,
  POLL_MS: 10000,
  SOUND_RMS: Math.sqrt(10),
};
export class SilentTalkGuard {
  silentFrom = 0;
  polledTo = 0;
  voice = [];
  done = false;
  window(_0xb3b0a6, _0x39f322, _0x291dc2) {
    if (this.done) {
      return;
    }
    if (!(_0xb3b0a6 <= SILENT_TALK.SOUND_RMS)) {
      this.silentFrom = 0;
      return;
    }
    if (!this.silentFrom) {
      this.silentFrom = this.polledTo = _0x39f322;
      this.voice = [];
      return;
    }
    if (_0x39f322 - this.polledTo < SILENT_TALK.POLL_MS) {
      return;
    }
    this.voice = [
      ...this.voice.filter(
        (_0xfecc09) => _0x39f322 - _0xfecc09.at < SILENT_TALK.VOICE_WITHIN_MS,
      ),
      {
        at: _0x39f322,
        secs: _0x291dc2(this.polledTo),
      },
    ];
    this.polledTo = _0x39f322;
  }
  due(_0x5791e0) {
    return (
      !this.done &&
      this.silentFrom > 0 &&
      _0x5791e0 - this.silentFrom >= SILENT_TALK.SILENT_MS &&
      this.voiceSecs() >= SILENT_TALK.VOICE_SECS
    );
  }
  voiceSecs() {
    return this.voice.reduce(
      (_0x11590b, _0x1d3ba9) => _0x11590b + _0x1d3ba9.secs,
      0,
    );
  }
  end() {
    this.done = true;
  }
  facts(_0x505c22) {
    return {
      silentSecs: this.silentFrom
        ? Math.round((_0x505c22 - this.silentFrom) / 1000)
        : 0,
      voiceSecs: Math.round(this.voiceSecs()),
    };
  }
}
