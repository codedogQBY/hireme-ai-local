import { path } from "./chunk_electron.js";
import { CHUNK_SEC, SAMPLE_RATE, chunk } from "./chunk_SAMPLE_RATE.js";
import {
  MIN_EMBEDDINGS,
  dropSilence,
  levelDb,
  pcm16ToFloat,
  voicedSeconds,
} from "./chunk_MIN_EMBEDDINGS.js";
const ENROLL_MAX_SEC = 45;
const ENROLL_MIN_VOICED_SEC = 20;
export const workerPath = path.join(__dirname, "./worker.js");
export function enqueueJob(_0x2d8b04, _0x122cb9, _0x476b03) {
  if (_0x122cb9.low) {
    _0x2d8b04.push(_0x122cb9);
  } else {
    const _0x1c07f8 = _0x2d8b04.findIndex((_0x5dc69b) => _0x5dc69b.low);
    if (_0x1c07f8 < 0) {
      _0x2d8b04.push(_0x122cb9);
    } else {
      _0x2d8b04.splice(_0x1c07f8, 0, _0x122cb9);
    }
  }
  const _0x1723de = [];
  let _0x413c25 = 0;
  for (const _0x1df3a9 of _0x2d8b04) {
    if (_0x1df3a9.low) {
      _0x413c25++;
    }
  }
  while (_0x413c25 > _0x476b03) {
    const _0x4db98a = _0x2d8b04.findIndex((_0x4b1ed4) => _0x4b1ed4.low);
    _0x1723de.push(..._0x2d8b04.splice(_0x4db98a, 1));
    _0x413c25--;
  }
  return _0x1723de;
}
export const LOAD_TIMEOUT_MS = 20000;
export const JOB_TIMEOUT_MS = 10000;
const PROGRESS_EVERY_MS = 500;
const MAX_SAMPLES = ENROLL_MAX_SEC * SAMPLE_RATE;
export class Enroller {
  constructor(_0xe30259, _0x1d9af5, _0xbcc60d) {
    this.engine = _0xe30259;
    this.store = _0x1d9af5;
    this.onProgress = _0xbcc60d;
  }
  buf = null;
  len = 0;
  lastProgressAt = 0;
  levelSamples = null;
  finishing = false;
  get active() {
    return this.buf !== null;
  }
  begin() {
    if (!this.store.hasAccount()) {
      return {
        ok: false,
        code: "NO_ACCOUNT",
      };
    }
    if (this.engine.state === "failed") {
      this.engine.ensureLoaded();
      if (this.engine.state === "failed") {
        return {
          ok: false,
          code: "ENGINE_UNAVAILABLE",
        };
      }
    } else {
      this.engine.ensureLoaded();
    }
    this.buf = new Int16Array(MAX_SAMPLES);
    this.len = 0;
    this.lastProgressAt = 0;
    this.finishing = false;
    return {
      ok: true,
    };
  }
  feed(_0x25bad6) {
    if (!this.buf || this.finishing) {
      return;
    }
    const _0x40597b = Math.min(_0x25bad6.length, MAX_SAMPLES - this.len);
    if (_0x40597b > 0) {
      this.buf.set(_0x25bad6.subarray(0, _0x40597b), this.len);
      this.len += _0x40597b;
    }
    this.levelSamples = pcm16ToFloat(
      _0x25bad6.subarray(Math.max(0, _0x25bad6.length - 3200)),
    );
    const _0x529c7a = Date.now();
    if (
      _0x529c7a - this.lastProgressAt >= PROGRESS_EVERY_MS ||
      this.len >= MAX_SAMPLES
    ) {
      this.lastProgressAt = _0x529c7a;
      this.onProgress(this.progress());
    }
  }
  progress() {
    const _0x104535 = this.buf
      ? pcm16ToFloat(this.buf.subarray(0, this.len))
      : new Float32Array(0);
    return {
      recordedSec: Math.round((this.len / SAMPLE_RATE) * 10) / 10,
      voicedSec: Math.round(voicedSeconds(_0x104535) * 10) / 10,
      levelDb: Math.round(
        this.levelSamples ? levelDb(this.levelSamples) : -100,
      ),
    };
  }
  cancel() {
    this.buf = null;
    this.len = 0;
    this.levelSamples = null;
    this.finishing = false;
  }
  async finish() {
    if (!this.buf || this.finishing) {
      return {
        ok: false,
        code: "NOT_STARTED",
      };
    }
    this.finishing = true;
    try {
      const _0x237c26 = pcm16ToFloat(this.buf.subarray(0, this.len));
      const _0x4e4cfa = dropSilence(_0x237c26);
      const _0x48ed2a = _0x4e4cfa.length / SAMPLE_RATE;
      if (_0x48ed2a < ENROLL_MIN_VOICED_SEC) {
        return {
          ok: false,
          code: "TOO_SHORT",
          voicedSec: Math.round(_0x48ed2a * 10) / 10,
        };
      }
      if (!this.store.hasAccount()) {
        return {
          ok: false,
          code: "NO_ACCOUNT",
        };
      }
      const _0x4eb69f = await this.engine.ensureLoaded();
      if (!_0x4eb69f) {
        return {
          ok: false,
          code: "ENGINE_UNAVAILABLE",
        };
      }
      const _0x2980e1 = [];
      for (const _0x3ed2e4 of chunk(_0x4e4cfa)) {
        const _0x3ceaa2 = await this.engine.embed(Float32Array.from(_0x3ed2e4));
        if (_0x3ceaa2) {
          _0x2980e1.push(_0x3ceaa2);
        }
      }
      console.log(
        "[Speaker] enrollment: voiced " +
          _0x48ed2a.toFixed(1) +
          "s, " +
          _0x2980e1.length +
          "/" +
          Math.ceil(_0x48ed2a / CHUNK_SEC) +
          " chunks embedded",
      );
      if (_0x2980e1.length < MIN_EMBEDDINGS) {
        return {
          ok: false,
          code: "FAILED",
        };
      }
      const _0x43c190 = this.store.save(_0x2980e1, _0x48ed2a);
      if (_0x43c190 !== "OK") {
        return {
          ok: false,
          code: _0x43c190,
        };
      }
      return {
        ok: true,
        voicedSec: Math.round(_0x48ed2a * 10) / 10,
        chunks: _0x2980e1.length,
      };
    } catch (_0x47b9b7) {
      console.warn("[Speaker] enrollment failed:", _0x47b9b7?.message);
      return {
        ok: false,
        code: "FAILED",
      };
    } finally {
      this.cancel();
    }
  }
}
