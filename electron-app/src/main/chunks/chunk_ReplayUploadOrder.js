import { fs } from "./chunk_fs.js";
import { WAV_HEADER_BYTES } from "./chunk_HEADER.js";
import { getLiveMainWindow } from "./chunk_OVERLAY_BACKING.js";
import { PACKET_MS, WebmOpusFile } from "./chunk_PACKET_MS.js";
export class ReplayUploadOrder {
  last = new Map();
  run(_0x4c1bcf, _0x1c6f27, _0x5c1dd5) {
    let _0x20b472 = this.last.get(_0x4c1bcf);
    if (!_0x20b472 || _0x20b472.startedAt !== _0x1c6f27) {
      const _0x1eafe7 = _0x20b472 ? _0x20b472.jobs : [];
      _0x20b472 = {
        startedAt: _0x1c6f27,
        gate: Promise.allSettled(_0x1eafe7).then(() => undefined),
        jobs: [],
      };
      this.last.set(_0x4c1bcf, _0x20b472);
    }
    const _0x10b0bc = _0x20b472.gate.then(_0x5c1dd5);
    _0x20b472.jobs.push(_0x10b0bc);
    return _0x10b0bc;
  }
}
const PIECE = 960000;
const STALL_TICKS = 20;
const SAMPLES_PER_MS = 16;
class RecordingEncoder {
  constructor(_0x3cb8aa, _0x4fd783 = 1000) {
    this.page = _0x3cb8aa;
    this.tickMs = _0x4fd783;
  }
  job = null;
  seq = 0;
  register(_0x49e877) {
    _0x49e877.handle("recording:pcm", (_0x51f942, _0x2c0bcc) =>
      this.pcm(_0x51f942.sender, _0x2c0bcc),
    );
    _0x49e877.handle(
      "recording:packets",
      (_0x13b55e, _0x10aff9, _0x28ed3b, _0xd65488) =>
        this.packets(_0x13b55e.sender, _0x10aff9, _0x28ed3b, _0xd65488),
    );
  }
  async encode(_0x3df00a, _0x43b17b, _0x6ae61b) {
    const _0x15890a = this.page();
    if (!_0x15890a || this.job || _0x6ae61b.aborted) {
      return false;
    }
    const _0x4ed8ef = _0x43b17b + ".part";
    const _0x32e8f0 = {};
    try {
      const _0x16b0c3 = await fs.promises.open(_0x3df00a, "r");
      const _0x4a5c82 = Math.max(
        0,
        (await _0x16b0c3.stat()).size - WAV_HEADER_BYTES,
      );
      const _0xceaf67 = _0x4a5c82 - (_0x4a5c82 % 2);
      const _0xe1585e = await WebmOpusFile.create(_0x4ed8ef).catch(
        async (_0x33cda1) => {
          await _0x16b0c3.close();
          throw _0x33cda1;
        },
      );
      const _0x154652 = {
        id: ++this.seq,
        page: _0x15890a,
        wav: _0x16b0c3,
        total: _0xceaf67,
        read: 0,
        out: _0xe1585e,
        silent: 0,
      };
      _0x32e8f0.job = this.job = _0x154652;
      const _0xbe534e = await this.answerOf(_0x154652, _0x6ae61b);
      if (_0xbe534e !== "ok") {
        throw new Error(_0xbe534e);
      }
      const _0x1f7ef3 = _0xceaf67 / 2 / SAMPLES_PER_MS;
      const _0x3bab29 = _0xe1585e.packets * PACKET_MS - _0x1f7ef3;
      if (
        _0x154652.read !== _0xceaf67 ||
        _0x3bab29 < 0 ||
        _0x3bab29 > PACKET_MS * 3
      ) {
        throw new Error(
          "incomplete: " +
            _0x154652.read +
            " of " +
            _0xceaf67 +
            " bytes, " +
            _0xe1585e.packets +
            " packets for " +
            Math.round(_0x1f7ef3) +
            " ms",
        );
      }
      this.job = null;
      await _0xe1585e.finish(_0x1f7ef3);
      await fs.promises.rename(_0x4ed8ef, _0x43b17b);
      return true;
    } catch (_0x23a456) {
      if (!_0x6ae61b.aborted) {
        console.warn("[Recording] not compressed:", _0x23a456.message);
      }
      return false;
    } finally {
      if (_0x32e8f0.job) {
        this.job = null;
        await _0x32e8f0.job.wav.close().catch(() => {});
        await _0x32e8f0.job.out.close();
      }
      await fs.promises
        .rm(_0x4ed8ef, {
          force: true,
        })
        .catch(() => {});
    }
  }
  answerOf(_0x575d0b, _0x4833bd) {
    return new Promise((_0x508d8c) => {
      const _0x40251d = setInterval(() => {
        if (++_0x575d0b.silent > STALL_TICKS) {
          _0x45a679("no answer from the page");
        }
      }, this.tickMs);
      const _0x185ad8 = () => _0x45a679("stopped");
      const _0x45a679 = (_0x230ca8) => {
        clearInterval(_0x40251d);
        _0x4833bd.removeEventListener("abort", _0x185ad8);
        _0x508d8c(_0x230ca8);
      };
      _0x4833bd.addEventListener("abort", _0x185ad8, {
        once: true,
      });
      _0x575d0b.page
        .executeJavaScript(
          "window.__hmEncodeRecording ? window.__hmEncodeRecording(" +
            _0x575d0b.id +
            ") : 'no encoder on the page'",
        )
        .then(
          (_0x35233e) => _0x45a679(String(_0x35233e)),
          (_0x50cfb8) => _0x45a679(String(_0x50cfb8?.message || _0x50cfb8)),
        );
    });
  }
  current(_0x1c89de, _0x3c0c51) {
    const _0x2d7f3b = this.job;
    if (
      !_0x2d7f3b ||
      _0x2d7f3b.id !== _0x3c0c51 ||
      _0x2d7f3b.page !== _0x1c89de
    ) {
      return null;
    }
    _0x2d7f3b.silent = 0;
    return _0x2d7f3b;
  }
  async pcm(_0x52a463, _0x5f0902) {
    const _0x1f28cb = this.current(_0x52a463, _0x5f0902);
    if (!_0x1f28cb) {
      return null;
    }
    const _0x2ee4c6 = Buffer.alloc(
      Math.min(PIECE, _0x1f28cb.total - _0x1f28cb.read),
    );
    if (_0x2ee4c6.length) {
      const { bytesRead: _0x48c8a0 } = await _0x1f28cb.wav.read(
        _0x2ee4c6,
        0,
        _0x2ee4c6.length,
        WAV_HEADER_BYTES + _0x1f28cb.read,
      );
      if (_0x48c8a0 !== _0x2ee4c6.length) {
        return null;
      }
      _0x1f28cb.read += _0x2ee4c6.length;
    }
    return _0x2ee4c6;
  }
  async packets(_0x5d2254, _0x13c867, _0x5371c1, _0x44cf52) {
    const _0x5a46e8 = this.current(_0x5d2254, _0x13c867);
    if (!_0x5a46e8) {
      return false;
    }
    const _0x175f6b = [];
    let _0x63c8ac = 0;
    for (const _0x35fb82 of _0x5371c1) {
      _0x175f6b.push(_0x44cf52.subarray(_0x63c8ac, (_0x63c8ac += _0x35fb82)));
    }
    if (_0x63c8ac !== _0x44cf52.length) {
      return false;
    }
    await _0x5a46e8.out.add(_0x175f6b);
    return true;
  }
}
export const recordingEncoder = new RecordingEncoder(
  () => getLiveMainWindow()?.webContents ?? null,
);
