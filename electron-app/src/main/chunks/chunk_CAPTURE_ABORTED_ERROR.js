export const CAPTURE_ABORTED_ERROR = "Audio capture start was cancelled";
const NO_DATA_STALE_MS = 30000;
export class CaptureState {
  cur = null;
  docs = new Map();
  get running() {
    return this.cur !== null;
  }
  get epoch() {
    if (this.cur) {
      return this.cur.epoch;
    } else {
      return 0;
    }
  }
  get feed() {
    if (this.cur) {
      return this.cur.feed;
    } else {
      return null;
    }
  }
  get ownerId() {
    if (this.cur?.owner) {
      return this.cur.owner.id;
    } else {
      return null;
    }
  }
  isCurrent(_0xe9748d) {
    return this.cur !== null && this.cur.epoch === _0xe9748d;
  }
  ownerOf(_0xef1879) {
    if (_0xef1879 === null) {
      return null;
    } else {
      return {
        id: _0xef1879,
        doc: this.docs.get(_0xef1879) ?? 0,
      };
    }
  }
  isOwnerGone(_0x1e97e9) {
    return (
      _0x1e97e9 !== null && (this.docs.get(_0x1e97e9.id) ?? 0) !== _0x1e97e9.doc
    );
  }
  begin(_0x455ba4, _0x168462, _0x6747a0, _0x1b9875) {
    this.cur = {
      epoch: _0x455ba4,
      feed: _0x168462,
      owner: _0x6747a0,
      startedAt: _0x1b9875,
      lastChunkAt: 0,
    };
  }
  end() {
    const _0x3cae93 = this.cur !== null;
    this.cur = null;
    return _0x3cae93;
  }
  noteChunk(_0x378716) {
    if (this.cur) {
      this.cur.lastChunkAt = _0x378716;
    }
  }
  documentGone(_0x5ac5ce) {
    this.docs.set(_0x5ac5ce, (this.docs.get(_0x5ac5ce) ?? 0) + 1);
    const _0x319354 = this.cur;
    if (!_0x319354 || !_0x319354.owner || _0x319354.owner.id !== _0x5ac5ce) {
      return "none";
    }
    if (_0x319354.feed === "renderer") {
      return "stop";
    } else {
      return "keep";
    }
  }
  verdict(_0x4289b0, _0x7492) {
    const _0x1c6fda = this.cur;
    if (!_0x1c6fda) {
      return {
        kind: "idle",
      };
    }
    if (this.isOwnerGone(_0x1c6fda.owner)) {
      return {
        kind: "stale",
        reason: "owner-gone",
      };
    }
    if (
      _0x4289b0 !== null &&
      _0x1c6fda.owner !== null &&
      _0x1c6fda.owner.id === _0x4289b0
    ) {
      return {
        kind: "stale",
        reason: "owner-restart",
      };
    }
    if (
      _0x7492 - Math.max(_0x1c6fda.startedAt, _0x1c6fda.lastChunkAt) >
      NO_DATA_STALE_MS
    ) {
      return {
        kind: "stale",
        reason: "no-data",
      };
    }
    return {
      kind: "live",
    };
  }
  ages(_0x53f351) {
    const _0x4598ab = this.cur;
    if (!_0x4598ab) {
      return null;
    }
    return {
      sinceStartSec: Math.round((_0x53f351 - _0x4598ab.startedAt) / 1000),
      sinceChunkSec: _0x4598ab.lastChunkAt
        ? Math.round((_0x53f351 - _0x4598ab.lastChunkAt) / 1000)
        : -1,
    };
  }
}
