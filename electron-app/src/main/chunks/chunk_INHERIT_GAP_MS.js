import { SPEAKER_EMBEDDING_DIM } from "./chunk_MIN_TAIL_CHUNK_SEC.js";
import {
  CLUSTER_EVICT_IDLE_MS,
  CLUSTER_EVICT_MAX_LINES,
  CLUSTER_WINDOW,
  MAX_CLUSTERS,
  ORPHAN_MAX,
  ORPHAN_TTL_MS,
  cosine,
  tagFor,
} from "./chunk_CLUSTER_WINDOW.js";
export const INHERIT_GAP_MS = 3000;
const CLUSTER_ASSIGN_COS = 0.5;
const CLUSTER_MARGIN = 0.08;
export const CLUSTER_NEW_COS = 0.3;
const CLUSTER_NEW_MIN_VOICED_SEC = 2.5;
const CLUSTER_FOUND_COS = 0.5;
const CLUSTER_MERGE_COS = 0.6;
function mergeAllowed(_0x1987a6, _0x792547) {
  if (_0x1987a6 === _0x792547) {
    return true;
  }
  return (
    (_0x1987a6 === null && _0x792547 === "answer") ||
    (_0x1987a6 === "answer" && _0x792547 === null)
  );
}
function centroidOf(_0x5ed6ca, _0x3932c4) {
  const _0x37b342 = new Float64Array(_0x3932c4);
  for (const _0x14e93b of _0x5ed6ca) {
    for (let _0xbea8ac = 0; _0xbea8ac < _0x3932c4; _0xbea8ac++) {
      _0x37b342[_0xbea8ac] += _0x14e93b.emb[_0xbea8ac];
    }
  }
  let _0x229644 = 0;
  for (let _0xd1276a = 0; _0xd1276a < _0x3932c4; _0xd1276a++) {
    _0x229644 += _0x37b342[_0xd1276a] * _0x37b342[_0xd1276a];
  }
  const _0x28ff4e = Math.sqrt(_0x229644) || 1;
  const _0x514b95 = new Float32Array(_0x3932c4);
  for (let _0x4dccc9 = 0; _0x4dccc9 < _0x3932c4; _0x4dccc9++) {
    _0x514b95[_0x4dccc9] = _0x37b342[_0x4dccc9] / _0x28ff4e;
  }
  return _0x514b95;
}
function maxMember(_0x508e09, _0x530edb) {
  let _0xab05 = -1;
  for (const _0x277c48 of _0x530edb.members) {
    const _0x282df0 = cosine(_0x508e09, _0x277c48.emb);
    if (_0x282df0 > _0xab05) {
      _0xab05 = _0x282df0;
    }
  }
  return _0xab05;
}
export class SpeakerClusters {
  constructor(_0x180dc1 = () => null, _0x39f2d7 = SPEAKER_EMBEDDING_DIM) {
    this.ruleOf = _0x180dc1;
    this.dim = _0x39f2d7;
  }
  clusters = [];
  orphans = [];
  alias = new Map();
  tags = new Map();
  nextId = 1;
  nextTag = 0;
  maxLive = 0;
  resolve(_0x14a4fe) {
    let _0x5b27c2 = _0x14a4fe;
    for (
      let _0x3c1280 = 0;
      _0x3c1280 < 64 && this.alias.has(_0x5b27c2);
      _0x3c1280++
    ) {
      _0x5b27c2 = this.alias.get(_0x5b27c2);
    }
    return _0x5b27c2;
  }
  aliases() {
    const _0xa0bb28 = {};
    for (const _0x1e30b3 of this.alias.keys()) {
      _0xa0bb28[_0x1e30b3] = this.resolve(_0x1e30b3);
    }
    return _0xa0bb28;
  }
  letterOf(_0x2f8905) {
    return this.tags.get(_0x2f8905) ?? null;
  }
  get liveCount() {
    return this.clusters.length;
  }
  get maxLiveCount() {
    return this.maxLive;
  }
  get orphanCount() {
    return this.orphans.length;
  }
  view() {
    return this.clusters.map((_0x3d0bcd) => ({
      id: _0x3d0bcd.id,
      tag: _0x3d0bcd.tag,
      members: _0x3d0bcd.members.length,
      lines: _0x3d0bcd.lines,
      createdAt: _0x3d0bcd.createdAt,
      lastAt: _0x3d0bcd.lastAt,
    }));
  }
  centroid(_0x103d1a) {
    return this.find(_0x103d1a)?.centroid ?? null;
  }
  score(_0x4945ab) {
    return this.clusters.map((_0x51a418) => [
      _0x51a418.id,
      round(cosine(_0x4945ab, _0x51a418.centroid)),
      round(maxMember(_0x4945ab, _0x51a418)),
    ]);
  }
  markAnswered(_0x1141a0) {
    const _0x262b9b = this.find(_0x1141a0);
    if (_0x262b9b) {
      _0x262b9b.answered = true;
    }
  }
  noteLine(_0x538cb0, _0x26d00a) {
    const _0x2bde9f = this.find(_0x538cb0);
    if (_0x2bde9f) {
      _0x2bde9f.lines++;
      _0x2bde9f.lastAt = Math.max(_0x2bde9f.lastAt, _0x26d00a);
    }
  }
  assign(_0x1e2b27) {
    const { emb: _0x4d1b14, at: _0x42b24b } = _0x1e2b27;
    this.expireOrphans(_0x42b24b);
    const _0x40d8ed = this.score(_0x4d1b14);
    const _0x3921e6 = {
      cluster: null,
      conf: null,
      scores: _0x40d8ed,
      membersBefore: 0,
      near: [],
      nearTie: false,
      merged: [],
      evicted: [],
    };
    let _0xc821c8 = null;
    let _0xbe8a46 = -2;
    let _0x4e8959 = -2;
    for (let _0x4f434e = 0; _0x4f434e < this.clusters.length; _0x4f434e++) {
      const _0x279e90 = _0x40d8ed[_0x4f434e][1];
      if (_0x279e90 > _0xbe8a46) {
        _0x4e8959 = _0xbe8a46;
        _0xbe8a46 = _0x279e90;
        _0xc821c8 = this.clusters[_0x4f434e];
      } else if (_0x279e90 > _0x4e8959) {
        _0x4e8959 = _0x279e90;
      }
    }
    const _0x412cd9 = _0xbe8a46 - (_0x4e8959 > -2 ? _0x4e8959 : 0);
    if (_0xc821c8 && _0xbe8a46 >= CLUSTER_ASSIGN_COS) {
      _0x3921e6.cluster = _0xc821c8.id;
      _0x3921e6.membersBefore = _0xc821c8.members.length;
      _0xc821c8.lines++;
      _0xc821c8.lastAt = Math.max(_0xc821c8.lastAt, _0x42b24b);
      if (_0x412cd9 < CLUSTER_MARGIN) {
        _0x3921e6.nearTie = true;
        _0x3921e6.conf = "low";
      } else if (_0x1e2b27.marked && _0x1e2b27.single) {
        _0x3921e6.conf = "high";
        this.addMember(_0xc821c8, _0x4d1b14, _0x42b24b);
        this.tryMerges(_0xc821c8, _0x3921e6);
        _0x3921e6.cluster = this.resolve(_0xc821c8.id);
      } else {
        _0x3921e6.conf = "low";
      }
      _0x3921e6.near = this.nearOf(_0x3921e6.cluster);
      return _0x3921e6;
    }
    if (_0xc821c8 && _0xbe8a46 >= CLUSTER_NEW_COS) {
      _0x3921e6.cluster = _0xc821c8.id;
      _0x3921e6.conf = "low";
      _0x3921e6.membersBefore = _0xc821c8.members.length;
      _0xc821c8.lines++;
      _0xc821c8.lastAt = Math.max(_0xc821c8.lastAt, _0x42b24b);
    } else {
      _0x3921e6.why = "pending";
    }
    if (
      _0x1e2b27.marked &&
      _0x1e2b27.single &&
      _0x1e2b27.voicedSec >= CLUSTER_NEW_MIN_VOICED_SEC
    ) {
      const _0x431f64 = {
        emb: _0x4d1b14,
        line: _0x1e2b27.line,
        at: _0x42b24b,
      };
      const _0x3a7ef1 = this.foundingGroup(_0x431f64);
      if (_0x3a7ef1.length > 0) {
        const _0x28b266 = this.create(_0x42b24b, _0x3921e6);
        if (_0x28b266) {
          if (_0x3921e6.cluster !== null && _0x3921e6.conf === "low") {
            const _0x125246 = this.find(_0x3921e6.cluster);
            if (_0x125246) {
              _0x125246.lines = Math.max(0, _0x125246.lines - 1);
            }
          }
          for (const _0x28ea9c of _0x3a7ef1) {
            this.addMember(_0x28b266, _0x28ea9c.emb, _0x28ea9c.at);
          }
          this.addMember(_0x28b266, _0x4d1b14, _0x42b24b);
          _0x28b266.lines = _0x3a7ef1.length + 1;
          _0x28b266.lastAt = _0x42b24b;
          this.orphans = this.orphans.filter(
            (_0x42c750) => !_0x3a7ef1.includes(_0x42c750),
          );
          _0x3921e6.cluster = _0x28b266.id;
          _0x3921e6.conf = "high";
          _0x3921e6.why = undefined;
          _0x3921e6.membersBefore = _0x3a7ef1.length;
          _0x3921e6.founded = {
            cluster: _0x28b266.id,
            lines: _0x3a7ef1.map((_0xda1f27) => _0xda1f27.line),
          };
          _0x3921e6.near = this.nearOf(_0x28b266.id);
          return _0x3921e6;
        }
        if (_0x3921e6.cluster === null) {
          _0x3921e6.why = "cap";
        }
      }
      this.orphans.push(_0x431f64);
      while (this.orphans.length > ORPHAN_MAX) {
        this.orphans.shift();
      }
    }
    if (_0x3921e6.cluster !== null) {
      _0x3921e6.near = this.nearOf(_0x3921e6.cluster);
    }
    return _0x3921e6;
  }
  clear() {
    this.clusters = [];
    this.orphans = [];
    this.alias.clear();
    this.tags.clear();
    this.nextId = 1;
    this.nextTag = 0;
    this.maxLive = 0;
  }
  find(_0x884e63) {
    const _0xbba098 = this.resolve(_0x884e63);
    return this.clusters.find((_0xa0e3bd) => _0xa0e3bd.id === _0xbba098);
  }
  addMember(_0x511bc9, _0x23551a, _0x2efb1b) {
    _0x511bc9.members.push({
      emb: _0x23551a,
      at: _0x2efb1b,
    });
    while (_0x511bc9.members.length > CLUSTER_WINDOW) {
      _0x511bc9.members.shift();
    }
    _0x511bc9.centroid = centroidOf(_0x511bc9.members, this.dim);
  }
  nearOf(_0x464aa9) {
    if (_0x464aa9 === null) {
      return [];
    }
    const _0x394271 = this.find(_0x464aa9);
    if (!_0x394271) {
      return [];
    }
    return this.clusters
      .filter((_0x1555d1) => _0x1555d1 !== _0x394271)
      .map((_0xcd65e) => [
        _0xcd65e.id,
        round(cosine(_0x394271.centroid, _0xcd65e.centroid)),
      ]);
  }
  foundingGroup(_0x2389cb) {
    const _0x1d5501 = (_0x39f301) =>
      this.clusters.some(
        (_0x304c4f) =>
          cosine(_0x39f301, _0x304c4f.centroid) >= CLUSTER_ASSIGN_COS,
      );
    if (_0x1d5501(_0x2389cb.emb)) {
      return [];
    }
    const _0x5f23dc = this.orphans
      .filter(
        (_0x3b9be1) =>
          cosine(_0x3b9be1.emb, _0x2389cb.emb) >= CLUSTER_FOUND_COS &&
          !_0x1d5501(_0x3b9be1.emb),
      )
      .sort(
        (_0x59ae0f, _0x158f4f) =>
          cosine(_0x158f4f.emb, _0x2389cb.emb) -
          cosine(_0x59ae0f.emb, _0x2389cb.emb),
      );
    const _0x393ff3 = [];
    for (const _0x1fbd1d of _0x5f23dc) {
      if (
        _0x393ff3.every(
          (_0x54b052) =>
            cosine(_0x54b052.emb, _0x1fbd1d.emb) >= CLUSTER_FOUND_COS,
        )
      ) {
        _0x393ff3.push(_0x1fbd1d);
      }
    }
    return _0x393ff3;
  }
  create(_0x1c07e6, _0xc04491) {
    if (this.clusters.length >= MAX_CLUSTERS) {
      const _0x208257 = this.evictable(_0x1c07e6);
      if (!_0x208257) {
        return null;
      }
      this.clusters = this.clusters.filter(
        (_0x3fd0a2) => _0x3fd0a2 !== _0x208257,
      );
      _0xc04491.evicted.push(_0x208257.id);
    }
    const _0x3172ab = {
      id: this.nextId++,
      tag: tagFor(this.nextTag++),
      members: [],
      centroid: new Float32Array(this.dim),
      lines: 0,
      createdAt: _0x1c07e6,
      lastAt: _0x1c07e6,
      answered: false,
    };
    this.tags.set(_0x3172ab.id, _0x3172ab.tag);
    this.clusters.push(_0x3172ab);
    this.maxLive = Math.max(this.maxLive, this.clusters.length);
    return _0x3172ab;
  }
  evictable(_0x2bc883) {
    let _0x1f29a9 = null;
    for (const _0x1cc947 of this.clusters) {
      if (
        this.ruleOf(_0x1cc947.id) !== null ||
        _0x1cc947.answered ||
        _0x1cc947.lines > CLUSTER_EVICT_MAX_LINES ||
        _0x2bc883 - _0x1cc947.lastAt < CLUSTER_EVICT_IDLE_MS
      ) {
        continue;
      }
      if (!_0x1f29a9 || _0x1cc947.lastAt < _0x1f29a9.lastAt) {
        _0x1f29a9 = _0x1cc947;
      }
    }
    return _0x1f29a9;
  }
  tryMerges(_0x373edf, _0x57c3e7) {
    let _0x17d334 = _0x373edf;
    for (let _0x541791 = 0; _0x541791 < MAX_CLUSTERS; _0x541791++) {
      if (_0x17d334.members.length < 2) {
        return;
      }
      const _0x5de249 = this.clusters.find(
        (_0xcf33a1) =>
          _0xcf33a1 !== _0x17d334 &&
          _0xcf33a1.members.length >= 2 &&
          cosine(_0x17d334.centroid, _0xcf33a1.centroid) >= CLUSTER_MERGE_COS &&
          mergeAllowed(this.ruleOf(_0x17d334.id), this.ruleOf(_0xcf33a1.id)),
      );
      if (!_0x5de249) {
        return;
      }
      const [_0x57a983, _0x26f01a] =
        _0x17d334.id < _0x5de249.id
          ? [_0x17d334, _0x5de249]
          : [_0x5de249, _0x17d334];
      _0x57a983.members = [..._0x57a983.members, ..._0x26f01a.members]
        .sort((_0x18dcd6, _0x36f09f) => _0x18dcd6.at - _0x36f09f.at)
        .slice(-CLUSTER_WINDOW);
      _0x57a983.centroid = centroidOf(_0x57a983.members, this.dim);
      _0x57a983.lines += _0x26f01a.lines;
      _0x57a983.lastAt = Math.max(_0x57a983.lastAt, _0x26f01a.lastAt);
      _0x57a983.createdAt = Math.min(_0x57a983.createdAt, _0x26f01a.createdAt);
      _0x57a983.answered = _0x57a983.answered || _0x26f01a.answered;
      this.clusters = this.clusters.filter(
        (_0x24787a) => _0x24787a !== _0x26f01a,
      );
      this.alias.set(_0x26f01a.id, _0x57a983.id);
      _0x57c3e7.merged.push({
        from: _0x26f01a.id,
        into: _0x57a983.id,
      });
      _0x17d334 = _0x57a983;
    }
  }
  expireOrphans(_0x47419f) {
    if (this.orphans.length) {
      this.orphans = this.orphans.filter(
        (_0x3236b8) => _0x47419f - _0x3236b8.at <= ORPHAN_TTL_MS,
      );
    }
  }
}
const round = (_0x230d9c) => Math.round(_0x230d9c * 1000) / 1000;
