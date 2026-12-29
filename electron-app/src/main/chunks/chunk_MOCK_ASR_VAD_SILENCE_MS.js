export const MOCK_ASR_VAD_SILENCE_MS = 600;
const MOCK_ASR_MARK_STALE_MS = 10000;
const MAX_MARKS = 8;
function createUtteranceClock(
  _0x2fc0fb = Date.now,
  _0x77b25a = MOCK_ASR_VAD_SILENCE_MS,
  _0x259060 = MOCK_ASR_MARK_STALE_MS,
) {
  let _0x229003 = [];
  let _0x41b9c5 = 1;
  return {
    started() {
      const _0x4739b2 = {
        id: _0x41b9c5++,
        start: _0x2fc0fb(),
        stop: 0,
      };
      _0x229003.push(_0x4739b2);
      while (_0x229003.length > MAX_MARKS) {
        _0x229003.shift();
      }
      return {
        utteranceId: _0x4739b2.id,
        at: _0x4739b2.start,
      };
    },
    stopped() {
      for (let _0x2b3303 = _0x229003.length - 1; _0x2b3303 >= 0; _0x2b3303--) {
        if (_0x229003[_0x2b3303].stop === 0) {
          _0x229003[_0x2b3303].stop = _0x2fc0fb();
          return;
        }
      }
    },
    take() {
      const _0x17f94e = _0x2fc0fb();
      while (true) {
        const _0x9c735c = _0x229003.shift();
        if (!_0x9c735c) {
          const _0x16487e = _0x17f94e - _0x77b25a;
          return {
            utteranceId: 0,
            startAt: _0x16487e,
            endAt: _0x16487e,
          };
        }
        if (_0x9c735c.stop !== 0 && _0x17f94e - _0x9c735c.stop > _0x259060) {
          continue;
        }
        const _0x2792ec = Math.max(
          _0x9c735c.start,
          Math.min(_0x17f94e, (_0x9c735c.stop || _0x17f94e) - _0x77b25a),
        );
        return {
          utteranceId: _0x9c735c.id,
          startAt: _0x9c735c.start,
          endAt: _0x2792ec,
        };
      }
    },
    clear() {
      _0x229003 = [];
    },
  };
}
export function forwardUtterances(
  _0x208992,
  _0x1f8f6b,
  _0x5b0906 = createUtteranceClock(),
) {
  let _0x1cce0b = null;
  _0x208992.on("transcript", (_0x257458) => {
    if (!_0x257458.isFinal) {
      _0x1f8f6b("mock:asr-transcript", _0x257458);
      return;
    }
    _0x1cce0b = _0x5b0906.take();
    _0x1f8f6b("mock:asr-transcript", {
      ..._0x257458,
      ..._0x1cce0b,
    });
  });
  _0x208992.on("final_dropped", () => {
    _0x1cce0b = null;
    _0x1f8f6b("mock:asr-utterance-end", _0x5b0906.take());
  });
  _0x208992.on("utterance_end", () => {
    if (_0x1cce0b) {
      _0x1f8f6b("mock:asr-utterance-end", _0x1cce0b);
    }
    _0x1cce0b = null;
  });
  _0x208992.on("speech_started", () =>
    _0x1f8f6b("mock:asr-speech-started", _0x5b0906.started()),
  );
  _0x208992.on("speech_stopped", () => _0x5b0906.stopped());
  let _0x2bd52d = false;
  let _0x151436 = false;
  const _0x61c8d1 = (_0x5523fd) => {
    if (_0x2bd52d !== _0x5523fd) {
      return;
    }
    _0x2bd52d = !_0x5523fd;
    _0x1f8f6b("mock:asr-link", {
      up: _0x5523fd,
    });
  };
  _0x208992.on("reconnecting", () => {
    if (!_0x151436) {
      _0x61c8d1(false);
    }
  });
  _0x208992.on("connected", () => {
    _0x151436 = false;
    _0x61c8d1(true);
  });
  for (const _0x201ba7 of ["disconnected", "reconnected"]) {
    _0x208992.on(_0x201ba7, () => {
      _0x5b0906.clear();
      _0x1cce0b = null;
      _0x151436 = _0x201ba7 === "disconnected";
      if (_0x201ba7 === "reconnected") {
        _0x61c8d1(true);
      } else {
        _0x2bd52d = false;
      }
      _0x1f8f6b("mock:asr-" + _0x201ba7);
    });
  }
}
