import { path } from "./chunk_electron.js";
import { fs } from "./chunk_fs.js";
import { CHUNK_RE, isRingId } from "./chunk_CHUNK_RE.js";
const SESSION_AUDIO_LIMITS = {
  SAMPLE_RATE: 16000,
  CHUNK_SECONDS: 60,
  MAX_AGE_MS: 86400000,
  MAX_BYTES: 2147483648,
  MAX_PENDING_BYTES: 960000,
};
const chunkName = (_0x391851) => String(_0x391851).padStart(6, "0") + ".pcm";
class SessionAudioRing {
  id;
  dir;
  chunkSamples;
  maxPending;
  onChunk;
  log;
  total = 0;
  written = 0;
  pending = [];
  pendingBytes = 0;
  writing = null;
  file = null;
  dirMade = false;
  _closed = false;
  _broken = "";
  waiters = [];
  constructor(_0x434372, _0x3f3a27, _0x1e309a = {}) {
    if (!isRingId(_0x3f3a27)) {
      throw new Error("bad ring id: " + _0x3f3a27);
    }
    const _0x8a2f = {
      ...SESSION_AUDIO_LIMITS,
      ..._0x1e309a.limits,
    };
    this.id = _0x3f3a27;
    this.dir = path.join(_0x434372, _0x3f3a27);
    this.chunkSamples = Math.max(
      1,
      Math.round(_0x8a2f.CHUNK_SECONDS * _0x8a2f.SAMPLE_RATE),
    );
    this.maxPending = _0x8a2f.MAX_PENDING_BYTES;
    this.onChunk = _0x1e309a.onChunk || (() => {});
    this.log = _0x1e309a.log || ((_0xc81001) => console.warn(_0xc81001));
  }
  get samples() {
    return this.total;
  }
  get writtenSamples() {
    return this.written;
  }
  get closed() {
    return this._closed;
  }
  get broken() {
    return this._broken;
  }
  get openChunk() {
    if (this.file) {
      return this.file.k;
    } else {
      return -1;
    }
  }
  append(_0x46fc3c) {
    if (this._closed || this._broken) {
      return;
    }
    const _0x23b5eb = _0x46fc3c.length >> 1;
    if (_0x23b5eb === 0) {
      return;
    }
    if (this.pendingBytes + _0x23b5eb * 2 > this.maxPending) {
      this.stop(
        "the disk is " + Math.round(this.pendingBytes / 32) + " ms behind",
      );
      return;
    }
    this.pending.push(Buffer.from(_0x46fc3c.subarray(0, _0x23b5eb * 2)));
    this.pendingBytes += _0x23b5eb * 2;
    this.total += _0x23b5eb;
    this.release();
    this.kick();
  }
  waitFor(_0x27948d, _0x2e3b6a) {
    if (this.total >= _0x27948d || this._closed || this._broken) {
      return Promise.resolve();
    }
    return new Promise((_0x3e5bab) => {
      const _0x5b3bed = {
        sample: _0x27948d,
        resolve: _0x3e5bab,
        timer: null,
      };
      _0x5b3bed.timer = setTimeout(() => {
        this.waiters = this.waiters.filter(
          (_0x30bc80) => _0x30bc80 !== _0x5b3bed,
        );
        _0x3e5bab();
      }, _0x2e3b6a);
      this.waiters.push(_0x5b3bed);
    });
  }
  async slice(_0x4a1006, _0x1b5fb0) {
    const _0x2e3539 = Math.max(0, Math.floor(_0x4a1006));
    const _0x2777db = Math.min(Math.floor(_0x1b5fb0), this.total);
    if (_0x2777db <= _0x2e3539) {
      return Buffer.alloc(0);
    }
    while (this.written < _0x2777db && !this._broken && this.writing) {
      await this.writing;
    }
    if (this.written < _0x2777db) {
      return null;
    }
    const _0x3987a9 = Buffer.alloc((_0x2777db - _0x2e3539) * 2);
    let _0x3adaa1 = _0x2e3539;
    while (_0x3adaa1 < _0x2777db) {
      const _0x59ec94 = Math.floor(_0x3adaa1 / this.chunkSamples);
      const _0x94db1f =
        Math.min(_0x2777db, (_0x59ec94 + 1) * this.chunkSamples) - _0x3adaa1;
      let _0x1d23c9 = null;
      try {
        _0x1d23c9 = await fs.promises.open(
          path.join(this.dir, chunkName(_0x59ec94)),
          "r",
        );
        const { bytesRead: _0x56b40b } = await _0x1d23c9.read(
          _0x3987a9,
          (_0x3adaa1 - _0x2e3539) * 2,
          _0x94db1f * 2,
          (_0x3adaa1 - _0x59ec94 * this.chunkSamples) * 2,
        );
        if (_0x56b40b !== _0x94db1f * 2) {
          return null;
        }
      } catch (_0x1bacf3) {
        if (_0x1bacf3?.code === "ENOENT") {
          return null;
        }
        throw _0x1bacf3;
      } finally {
        await _0x1d23c9?.close();
      }
      _0x3adaa1 += _0x94db1f;
    }
    return _0x3987a9;
  }
  async close() {
    if (!this._closed) {
      this._closed = true;
      this.release();
    }
    while (this.writing) {
      await this.writing;
    }
    await this.closeFile();
  }
  stop(_0x2c3d74) {
    if (this._broken) {
      return;
    }
    this._broken = _0x2c3d74;
    this.pending = [];
    this.pendingBytes = 0;
    this.log("[SessionAudio] ring " + this.id + " stopped: " + _0x2c3d74);
    this.release();
    if (!this.writing) {
      this.closeFile();
    }
  }
  release() {
    if (!this.waiters.length) {
      return;
    }
    const _0xbca899 = this._closed || !!this._broken;
    this.waiters = this.waiters.filter((_0x1f9f7d) => {
      if (!_0xbca899 && this.total < _0x1f9f7d.sample) {
        return true;
      }
      if (_0x1f9f7d.timer) {
        clearTimeout(_0x1f9f7d.timer);
      }
      _0x1f9f7d.resolve();
      return false;
    });
  }
  kick() {
    if (this.writing || !this.pending.length || this._broken) {
      return;
    }
    this.writing = this.drain().finally(() => {
      this.writing = null;
      this.kick();
    });
  }
  async drain() {
    try {
      while (this.pending.length && !this._broken) {
        const _0x465234 =
          this.pending.length === 1
            ? this.pending[0]
            : Buffer.concat(this.pending);
        this.pending = [];
        this.pendingBytes = 0;
        let _0x5c8b80 = 0;
        while (_0x5c8b80 < _0x465234.length) {
          const _0xadc68c = Math.floor(this.written / this.chunkSamples);
          const _0x4ea96b = Math.min(
            (_0xadc68c + 1) * this.chunkSamples - this.written,
            (_0x465234.length - _0x5c8b80) >> 1,
          );
          const _0x129b01 = await this.fileFor(_0xadc68c);
          await _0x129b01.write(
            _0x465234,
            _0x5c8b80,
            _0x4ea96b * 2,
            (this.written - _0xadc68c * this.chunkSamples) * 2,
          );
          _0x5c8b80 += _0x4ea96b * 2;
          this.written += _0x4ea96b;
        }
      }
      if (this._broken) {
        await this.closeFile();
      }
    } catch (_0x2949a2) {
      await this.closeFile();
      this.stop("write failed: " + (_0x2949a2?.code || _0x2949a2?.message));
    }
  }
  async fileFor(_0x362767) {
    if (this.file && this.file.k === _0x362767) {
      return this.file.fh;
    }
    await this.closeFile();
    if (!this.dirMade) {
      await fs.promises.mkdir(this.dir, {
        recursive: true,
      });
      this.dirMade = true;
    }
    const _0x73f65 = await fs.promises.open(
      path.join(this.dir, chunkName(_0x362767)),
      "w",
    );
    this.file = {
      k: _0x362767,
      fh: _0x73f65,
    };
    this.onChunk(_0x362767);
    return _0x73f65;
  }
  async closeFile() {
    const _0x6356a8 = this.file;
    this.file = null;
    if (_0x6356a8) {
      await _0x6356a8.fh.close().catch(() => {});
    }
  }
}
export class SessionAudioStore {
  root;
  limits;
  now;
  log;
  live = new Map();
  keep = () => false;
  sweeping = null;
  sweepAgain = false;
  constructor(_0x428ed5, _0xd21030 = {}) {
    this.root = _0x428ed5;
    this.limits = {
      ...SESSION_AUDIO_LIMITS,
      ..._0xd21030.limits,
    };
    this.now = _0xd21030.now || Date.now;
    this.log = _0xd21030.log || ((_0x15770b) => console.log(_0x15770b));
  }
  setKeep(_0x4abe9e) {
    this.keep = _0x4abe9e;
  }
  open(_0x4ad121) {
    const _0x2aeaf9 = new SessionAudioRing(this.root, _0x4ad121, {
      limits: this.limits,
      log: this.log,
      onChunk: (_0x481454) => {
        if (_0x481454 > 0) {
          this.sweepQuietly();
        }
      },
    });
    this.live.set(_0x4ad121, _0x2aeaf9);
    return _0x2aeaf9;
  }
  isLive(_0x9151ee) {
    return this.live.has(_0x9151ee);
  }
  async end(_0x23bc41) {
    await _0x23bc41.close();
    if (this.live.get(_0x23bc41.id) === _0x23bc41) {
      this.live.delete(_0x23bc41.id);
    }
    await this.release(_0x23bc41.id);
  }
  async release(_0x574f95) {
    if (
      !isRingId(_0x574f95) ||
      this.live.has(_0x574f95) ||
      this.keep(_0x574f95)
    ) {
      return;
    }
    await fs.promises.rm(path.join(this.root, _0x574f95), {
      recursive: true,
      force: true,
    });
  }
  sweep() {
    if (this.sweeping) {
      this.sweepAgain = true;
      return this.sweeping;
    }
    this.sweeping = this.sweepOnce().finally(() => {
      this.sweeping = null;
      if (this.sweepAgain) {
        this.sweepAgain = false;
        this.sweepQuietly();
      }
    });
    return this.sweeping;
  }
  sweepQuietly() {
    this.sweep().catch((_0x484e27) =>
      this.log(
        "[SessionAudio] sweep failed: " +
          (_0x484e27?.code || _0x484e27?.message),
      ),
    );
  }
  async sweepOnce() {
    const _0x1b24f5 = {
      dirs: 0,
      chunks: 0,
      bytes: 0,
    };
    let _0x4fd63e;
    try {
      _0x4fd63e = await fs.promises.readdir(this.root);
    } catch (_0xf9e7ec) {
      if (_0xf9e7ec?.code === "ENOENT") {
        return _0x1b24f5;
      }
      throw _0xf9e7ec;
    }
    const _0x504638 = [];
    for (const _0x3d60a9 of _0x4fd63e) {
      if (!isRingId(_0x3d60a9)) {
        continue;
      }
      const _0x39d099 = path.join(this.root, _0x3d60a9);
      if (!this.live.has(_0x3d60a9) && !this.keep(_0x3d60a9)) {
        await fs.promises.rm(_0x39d099, {
          recursive: true,
          force: true,
        });
        _0x1b24f5.dirs++;
        continue;
      }
      let _0x5cb78b = [];
      try {
        _0x5cb78b = await fs.promises.readdir(_0x39d099);
      } catch {
        continue;
      }
      const _0x544632 = this.live.get(_0x3d60a9)?.openChunk ?? -1;
      for (const _0x276a46 of _0x5cb78b) {
        const _0x2055b9 = CHUNK_RE.exec(_0x276a46);
        if (!_0x2055b9 || Number(_0x2055b9[1]) === _0x544632) {
          continue;
        }
        const _0x5ccd5a = await fs.promises
          .stat(path.join(_0x39d099, _0x276a46))
          .catch(() => null);
        if (_0x5ccd5a) {
          _0x504638.push({
            id: _0x3d60a9,
            file: path.join(_0x39d099, _0x276a46),
            mtime: _0x5ccd5a.mtimeMs,
            size: _0x5ccd5a.size,
          });
        }
      }
    }
    _0x504638.sort((_0x373b22, _0x16ea0c) => _0x373b22.mtime - _0x16ea0c.mtime);
    let _0x4f74a5 = _0x504638.reduce(
      (_0xcc45a5, _0x2ad750) => _0xcc45a5 + _0x2ad750.size,
      0,
    );
    const _0x1fb619 = Math.max(
      1,
      Math.round(this.limits.CHUNK_SECONDS * this.limits.SAMPLE_RATE),
    );
    for (const _0x4f1b95 of this.live.values()) {
      if (_0x4f1b95.openChunk >= 0) {
        _0x4f74a5 +=
          Math.max(
            0,
            _0x4f1b95.writtenSamples - _0x4f1b95.openChunk * _0x1fb619,
          ) * 2;
      }
    }
    const _0x3e9b04 = this.now() - this.limits.MAX_AGE_MS;
    const _0x33979e = new Set();
    for (const _0x555183 of _0x504638) {
      if (_0x555183.mtime >= _0x3e9b04 && _0x4f74a5 <= this.limits.MAX_BYTES) {
        break;
      }
      await fs.promises.rm(_0x555183.file, {
        force: true,
      });
      _0x4f74a5 -= _0x555183.size;
      _0x1b24f5.chunks++;
      _0x1b24f5.bytes += _0x555183.size;
      _0x33979e.add(_0x555183.id);
    }
    for (const _0x369ea9 of _0x33979e) {
      if (this.live.has(_0x369ea9)) {
        continue;
      }
      const _0x56919f = path.join(this.root, _0x369ea9);
      const _0x3ccf26 = await fs.promises.readdir(_0x56919f).catch(() => []);
      if (!_0x3ccf26.some((_0x4c37e4) => CHUNK_RE.test(_0x4c37e4))) {
        await fs.promises.rm(_0x56919f, {
          recursive: true,
          force: true,
        });
        _0x1b24f5.dirs++;
      }
    }
    if (_0x1b24f5.dirs || _0x1b24f5.chunks) {
      this.log(
        "[SessionAudio] sweep: " +
          _0x1b24f5.dirs +
          " dirs, " +
          _0x1b24f5.chunks +
          " chunk files (" +
          Math.round(_0x1b24f5.bytes / 1048576) +
          " MB) removed",
      );
    }
    return _0x1b24f5;
  }
}
