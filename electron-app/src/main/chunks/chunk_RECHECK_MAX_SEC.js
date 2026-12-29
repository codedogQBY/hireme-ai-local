import { path } from "./chunk_electron.js";
import { fs } from "./chunk_fs.js";
import { writeFileAtomicSync } from "./chunk_PROXY_CERT_NAMES.js";
import { HEADER, infoFile, opusFile, wavHeader } from "./chunk_HEADER.js";
export const RECHECK_MAX_SEC = 300;
export const AFTER_MARK_SEC = 120;
export const SOFT_RETRY_MS = 30000;
export const SOFT_RETRIES = 3;
const RECORDING_MAX_AGE_MS = 1209600000;
const WAV_UPLOAD_MAX_BYTES = 125829120;
const DISK_RESERVE = 209715200;
const DISK_CHECK_EVERY = 2097152;
class LiveRecording {
  constructor(_0x25b806, _0x266985, _0x508ccb) {
    this.rec = _0x25b806;
    this.maxBytes = _0x266985;
    this.log = _0x508ccb;
  }
  bytes = 0;
  out = null;
  failed = null;
  nextDiskCheck = 0;
  write(_0x53e943) {
    if (this.failed || this.bytes >= this.maxBytes) {
      return;
    }
    if (!this.out) {
      try {
        fs.mkdirSync(path.dirname(this.rec.file), {
          recursive: true,
        });
        writeInfo(this.rec);
      } catch (_0x57cc47) {
        this.fail(_0x57cc47);
        return;
      }
      this.out = fs.createWriteStream(this.rec.file, {
        mode: 384,
      });
      this.out.on("error", (_0x5cf4d8) => this.fail(_0x5cf4d8));
      this.out.write(wavHeader(0));
    }
    this.out.write(Buffer.from(_0x53e943));
    this.bytes += _0x53e943.length;
    if (this.bytes >= this.nextDiskCheck) {
      this.nextDiskCheck = this.bytes + DISK_CHECK_EVERY;
      fs.statfs(path.dirname(this.rec.file), (_0x4ba4e1, _0x2d9e74) => {
        if (!_0x4ba4e1 && _0x2d9e74.bavail * _0x2d9e74.bsize < DISK_RESERVE) {
          this.fail(new Error("the disk is nearly full"));
        }
      });
    }
  }
  async close() {
    const _0x9435d7 = this.out;
    if (!_0x9435d7) {
      return;
    }
    this.out = null;
    await new Promise((_0x21914b) => {
      _0x9435d7.once("close", _0x21914b);
      _0x9435d7.end();
      if (_0x9435d7.destroyed) {
        _0x21914b();
      }
    });
    await fixHeader(this.rec.file);
  }
  fail(_0x29d033) {
    if (this.failed) {
      return;
    }
    this.failed = _0x29d033;
    this.log(
      "[Recording] interviewer audio stops at " +
        this.bytes +
        " bytes: " +
        (_0x29d033.code || _0x29d033.message),
    );
  }
}
function writeInfo(_0x3cba22) {
  writeFileAtomicSync(
    infoFile(_0x3cba22.file),
    JSON.stringify({
      v: 1,
      serverSessionId: _0x3cba22.serverSessionId,
      startedAt: _0x3cba22.startedAt,
      owner: _0x3cba22.owner,
      attempts: _0x3cba22.attempts,
    }),
  );
}
function readInfo(_0xc62123) {
  try {
    const _0x548822 = JSON.parse(fs.readFileSync(infoFile(_0xc62123), "utf8"));
    if (
      _0x548822?.v !== 1 ||
      !(_0x548822.serverSessionId > 0) ||
      !(_0x548822.startedAt > 0) ||
      typeof _0x548822.owner !== "string" ||
      !_0x548822.owner
    ) {
      return null;
    }
    return {
      serverSessionId: _0x548822.serverSessionId,
      startedAt: _0x548822.startedAt,
      owner: _0x548822.owner,
      attempts: Number(_0x548822.attempts) || 0,
      file: _0xc62123,
    };
  } catch {
    return null;
  }
}
async function fixHeader(_0x2a624c) {
  const _0x41aa3f = await fs.promises.open(_0x2a624c, "r+");
  try {
    const _0x3adbcf = Math.max(0, (await _0x41aa3f.stat()).size - HEADER);
    await _0x41aa3f.write(wavHeader(_0x3adbcf - (_0x3adbcf % 2)), 0, HEADER, 0);
  } finally {
    await _0x41aa3f.close();
  }
}
export async function readForUpload(
  _0x252f4d,
  _0x1a54ee = WAV_UPLOAD_MAX_BYTES,
) {
  if (
    !_0x252f4d.endsWith(".wav") ||
    (await fs.promises.stat(_0x252f4d)).size <= HEADER + _0x1a54ee
  ) {
    return fs.promises.readFile(_0x252f4d);
  }
  const _0x263927 = await fs.promises.open(_0x252f4d, "r");
  try {
    const _0x4217b5 = Buffer.alloc(HEADER + _0x1a54ee);
    await _0x263927.read(_0x4217b5, HEADER, _0x1a54ee, HEADER);
    wavHeader(_0x1a54ee).copy(_0x4217b5);
    return _0x4217b5;
  } finally {
    await _0x263927.close();
  }
}
export class SystemRecordings {
  constructor(
    _0x33acdf,
    _0x2b3c9d,
    _0x1f3571 = (_0x8124dc) => console.log(_0x8124dc),
  ) {
    this.dir = _0x33acdf;
    this.maxBytes = _0x2b3c9d;
    this.log = _0x1f3571;
  }
  live = null;
  closing = new Set();
  begin(_0x165a55, _0x5568a7, _0x22b56d) {
    this.end();
    if (!(_0x165a55 > 0) || !(_0x5568a7 > 0) || !_0x22b56d) {
      return;
    }
    this.live = new LiveRecording(
      {
        serverSessionId: _0x165a55,
        startedAt: _0x5568a7,
        owner: _0x22b56d,
        attempts: 0,
        file: path.join(this.dir(), _0x5568a7 + ".wav"),
      },
      this.maxBytes,
      this.log,
    );
  }
  write(_0xc0dbb0) {
    this.live?.write(_0xc0dbb0);
  }
  async end() {
    const _0x54cd71 = this.live;
    this.live = null;
    if (!_0x54cd71 || _0x54cd71.bytes === 0) {
      return null;
    }
    const { file: _0x141a4d } = _0x54cd71.rec;
    this.closing.add(_0x141a4d);
    try {
      await _0x54cd71.close();
      return _0x54cd71.rec;
    } catch (_0x10fc80) {
      this.log(
        "[Recording] could not finish " +
          path.basename(_0x141a4d) +
          ": " +
          _0x10fc80.message,
      );
      return null;
    } finally {
      this.closing.delete(_0x141a4d);
    }
  }
  async pending(_0x5341c7) {
    if (!_0x5341c7) {
      return [];
    }
    const _0x24bf15 = [];
    for (const _0x110576 of await this.files()) {
      if (_0x110576 === this.live?.rec.file || this.closing.has(_0x110576)) {
        continue;
      }
      const _0xf4b2b4 = readInfo(_0x110576);
      if (_0xf4b2b4?.owner !== _0x5341c7) {
        continue;
      }
      try {
        await fixHeader(_0x110576);
        _0x24bf15.push(_0xf4b2b4);
      } catch {}
    }
    return _0x24bf15.sort(
      (_0x3d9c9a, _0x3cbaf8) => _0x3d9c9a.startedAt - _0x3cbaf8.startedAt,
    );
  }
  countAttempt(_0x3a7521) {
    _0x3a7521.attempts++;
    try {
      writeInfo(_0x3a7521);
    } catch {}
  }
  async remove(_0x5ac665) {
    for (const _0x15d52d of [
      opusFile(_0x5ac665.file) + ".part",
      opusFile(_0x5ac665.file),
      _0x5ac665.file,
      infoFile(_0x5ac665.file),
    ]) {
      await fs.promises
        .rm(_0x15d52d, {
          force: true,
          maxRetries: 3,
          retryDelay: 200,
        })
        .catch((_0xf30dd6) =>
          this.log(
            "[Recording] " +
              path.basename(_0x15d52d) +
              " not removed: " +
              _0xf30dd6.message,
          ),
        );
    }
  }
  async prune(_0x5c025b = Date.now()) {
    let _0x191e62 = 0;
    for (const _0x4f6f87 of await this.files()) {
      if (_0x4f6f87 === this.live?.rec.file || this.closing.has(_0x4f6f87)) {
        continue;
      }
      if (
        _0x5c025b - Number(path.basename(_0x4f6f87, ".wav")) <
        RECORDING_MAX_AGE_MS
      ) {
        continue;
      }
      await this.remove({
        file: _0x4f6f87,
      });
      _0x191e62++;
    }
    return _0x191e62;
  }
  async files() {
    const _0x1af0b2 = await fs.promises.readdir(this.dir()).catch(() => []);
    return _0x1af0b2
      .filter((_0x2f0f25) => /^\d+\.wav$/.test(_0x2f0f25))
      .map((_0x2ee05c) => path.join(this.dir(), _0x2ee05c));
  }
}
