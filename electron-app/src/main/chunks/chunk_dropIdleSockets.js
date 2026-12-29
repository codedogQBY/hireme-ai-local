import { gzipInit, isGzipRefusal } from "./chunk_zlib.js";
import {
  forgetGzip,
  gzipAllowed,
  isGzipNotUnderstood,
  noteReqEncodings,
  originOf,
  refuseGzip,
} from "./chunk_origins.js";
export function dropIdleSockets(_0x33fedc) {
  let _0x163e8e = 0;
  for (const _0x10a7b0 of Object.values(_0x33fedc.freeSockets)) {
    for (const _0x4554fc of [...(_0x10a7b0 || [])]) {
      if (_0x4554fc.destroyed) {
        continue;
      }
      try {
        _0x4554fc.destroy();
        _0x163e8e++;
      } catch {}
    }
  }
  return _0x163e8e;
}
const REQ_ENCODINGS_HEADER = "X-Req-Encodings";
const REQ_ENCODING_REFUSED_HEADER = "X-Req-Encoding-Refused";
function headerOf$1(_0x4b1768, _0x20232f) {
  try {
    const _0x3a6087 = _0x4b1768?.headers?.get?.(_0x20232f);
    if (typeof _0x3a6087 === "string") {
      return _0x3a6087;
    } else {
      return null;
    }
  } catch {
    return null;
  }
}
function discardBody(_0x328210) {
  try {
    if (_0x328210?.body && typeof _0x328210.body.resume === "function") {
      _0x328210.body.resume();
    } else if (typeof _0x328210?.arrayBuffer === "function") {
      Promise.resolve(_0x328210.arrayBuffer()).catch(() => {});
    }
  } catch {}
}
export function gzipRequests(_0x37c9b2) {
  return async (_0x48e4e5, _0x542a64) => {
    const _0x4d3a0d = originOf(_0x48e4e5);
    const _0x47471c = gzipAllowed(_0x4d3a0d) ? await gzipInit(_0x542a64) : null;
    const _0xda172e = await _0x37c9b2(_0x48e4e5, _0x47471c || _0x542a64);
    const _0x562827 =
      !!_0x47471c &&
      isGzipRefusal(
        _0xda172e?.status,
        headerOf$1(_0xda172e, REQ_ENCODING_REFUSED_HEADER),
      );
    if (
      _0x562827 ||
      (_0x47471c &&
        isGzipNotUnderstood(
          _0xda172e?.status,
          headerOf$1(_0xda172e, REQ_ENCODINGS_HEADER),
        ))
    ) {
      if (_0x562827) {
        refuseGzip(_0x4d3a0d);
      } else {
        forgetGzip(_0x4d3a0d);
      }
      discardBody(_0xda172e);
      console.warn(
        "[ReqGzip] " +
          _0x4d3a0d +
          " " +
          (_0x562827 ? "refused" : "did not understand") +
          " a gzip body (" +
          _0xda172e?.status +
          "): sent again uncompressed; plain bodies only to it " +
          (_0x562827 ? "from now on" : "until it takes gzip again"),
      );
      const _0x1052c0 = await _0x37c9b2(_0x48e4e5, _0x542a64);
      noteReqEncodings(_0x4d3a0d, headerOf$1(_0x1052c0, REQ_ENCODINGS_HEADER));
      return _0x1052c0;
    }
    noteReqEncodings(_0x4d3a0d, headerOf$1(_0xda172e, REQ_ENCODINGS_HEADER));
    return _0xda172e;
  };
}
