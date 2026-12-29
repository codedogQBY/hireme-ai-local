import { fs } from "./chunk_fs.js";
import { element, float64, uint, uint64 } from "./chunk_uint.js";
export const PACKET_MS = 60;
const PRE_SKIP = 312;
const CLUSTER_PACKETS = 500;
function opusHead() {
  const _0x1d52ac = Buffer.alloc(19);
  _0x1d52ac.write("OpusHead", 0, "latin1");
  _0x1d52ac[8] = 1;
  _0x1d52ac[9] = 1;
  _0x1d52ac.writeUInt16LE(PRE_SKIP, 10);
  _0x1d52ac.writeUInt32LE(16000, 12);
  return _0x1d52ac;
}
const EBML = element(
  "1a45dfa3",
  element("4286", uint(1)),
  element("42f7", uint(1)),
  element("42f2", uint(4)),
  element("42f3", uint(8)),
  element("4282", Buffer.from("webm")),
  element("4287", uint(4)),
  element("4285", uint(2)),
);
const TRACKS = element(
  "1654ae6b",
  element(
    "ae",
    element("d7", uint(1)),
    element("73c5", uint(1)),
    element("83", uint(2)),
    element("9c", uint(0)),
    element("86", Buffer.from("A_OPUS")),
    element("63a2", opusHead()),
    element("56aa", uint((PRE_SKIP * 1000000000) / 48000)),
    element("56bb", uint(80000000)),
    element("e1", element("b5", float64(48000)), element("9f", uint(1))),
  ),
);
const CONTENT = EBML.length + 12;
function head(_0x5d1929, _0x30e53d, _0x3c0a2d) {
  const _0x15a9ba = element(
    "1549a966",
    element("2ad7b1", uint(1000000)),
    element("4489", float64(_0x5d1929)),
    element("4d80", Buffer.from("HireMe")),
    element("5741", Buffer.from("HireMe")),
  );
  const _0x56dc44 = (_0x1a730b, _0x4d816f) =>
    element(
      "4dbb",
      element("53ab", Buffer.from(_0x1a730b, "hex")),
      element("53ac", uint64(_0x4d816f)),
    );
  const _0x5d392d = (_0x4a9cdf) =>
    element(
      "114d9b74",
      _0x56dc44("1549a966", _0x4a9cdf),
      _0x56dc44("1654ae6b", _0x4a9cdf + _0x15a9ba.length),
      _0x56dc44("1c53bb6b", _0x30e53d),
    );
  const _0x40da35 = Buffer.concat([
    Buffer.from("18538067", "hex"),
    _0x3c0a2d === null
      ? Buffer.from("01ffffffffffffff", "hex")
      : uint64(_0x3c0a2d),
  ]);
  if (_0x3c0a2d !== null) {
    _0x40da35[4] = 1;
  }
  return Buffer.concat([
    EBML,
    _0x40da35,
    _0x5d392d(_0x5d392d(0).length),
    _0x15a9ba,
    TRACKS,
  ]);
}
export class WebmOpusFile {
  constructor(_0x197a16) {
    this.f = _0x197a16;
  }
  packets = 0;
  at = 0;
  cluster = [];
  cues = [];
  static async create(_0x26873b) {
    const _0x5a71fd = new WebmOpusFile(
      await fs.promises.open(_0x26873b, "w", 384),
    );
    try {
      await _0x5a71fd.append(head(0, 0, null));
    } catch (_0x1f52d7) {
      await _0x5a71fd.close();
      throw _0x1f52d7;
    }
    return _0x5a71fd;
  }
  async add(_0x4c79af) {
    for (const _0x3a7f0e of _0x4c79af) {
      this.cluster.push(_0x3a7f0e);
      this.packets++;
      if (this.cluster.length === CLUSTER_PACKETS) {
        await this.endCluster();
      }
    }
  }
  async finish(_0x4565fb) {
    await this.endCluster();
    const _0x3aa7cd = this.at - CONTENT;
    await this.append(element("1c53bb6b", ...this.cues));
    const _0x6bf925 = head(_0x4565fb, _0x3aa7cd, this.at - CONTENT);
    await this.f.write(_0x6bf925, 0, _0x6bf925.length, 0);
    await this.f.sync();
    await this.close();
  }
  async close() {
    await this.f.close().catch(() => {});
  }
  async append(_0x36b844) {
    await this.f.write(_0x36b844, 0, _0x36b844.length, this.at);
    this.at += _0x36b844.length;
  }
  async endCluster() {
    const _0x5075bd = this.cluster;
    if (!_0x5075bd.length) {
      return;
    }
    this.cluster = [];
    const _0x2c7acc = (this.packets - _0x5075bd.length) * PACKET_MS;
    this.cues.push(
      element(
        "bb",
        element("b3", uint(_0x2c7acc)),
        element(
          "b7",
          element("f7", uint(1)),
          element("f1", uint(this.at - CONTENT)),
        ),
      ),
    );
    await this.append(
      element(
        "1f43b675",
        element("e7", uint(_0x2c7acc)),
        ..._0x5075bd.map((_0x4ad81a, _0x2d57af) => {
          const _0x12acca = Buffer.from([129, 0, 0, 128]);
          _0x12acca.writeInt16BE(_0x2d57af * PACKET_MS, 1);
          return element("a3", _0x12acca, _0x4ad81a);
        }),
      ),
    );
  }
}
