import zlib from "zlib";
import util from "util";
export const REQ_GZIP_MIN_BYTES = 16384;
const REQ_GZIP_LEVEL = 5;
const REQ_RAW_BYTES_HEADER = "X-Req-Raw-Bytes";
const gzipAsync = util.promisify(zlib.gzip);
export function isGzipRefusal(_0x336389, _0x4cd5f6) {
  return (
    _0x336389 === 415 &&
    typeof _0x4cd5f6 === "string" &&
    _0x4cd5f6.trim() === "1"
  );
}
function rawBodyOf(_0x2f262c) {
  if (typeof _0x2f262c === "string") {
    return Buffer.from(_0x2f262c, "utf8");
  }
  if (Buffer.isBuffer(_0x2f262c)) {
    return _0x2f262c;
  }
  if (ArrayBuffer.isView(_0x2f262c)) {
    return Buffer.from(
      _0x2f262c.buffer,
      _0x2f262c.byteOffset,
      _0x2f262c.byteLength,
    );
  }
  return null;
}
function headerObject(_0x328dbb) {
  const _0x2d0c46 = {};
  try {
    if (Array.isArray(_0x328dbb)) {
      for (const _0x32da2b of _0x328dbb) {
        if (Array.isArray(_0x32da2b) && _0x32da2b.length >= 2) {
          _0x2d0c46[String(_0x32da2b[0])] = String(_0x32da2b[1]);
        }
      }
    } else if (_0x328dbb && typeof _0x328dbb.forEach === "function") {
      _0x328dbb.forEach((_0x27480d, _0x28d2ae) => {
        _0x2d0c46[_0x28d2ae] = _0x27480d;
      });
    } else if (_0x328dbb && typeof _0x328dbb === "object") {
      for (const [_0x4daa81, _0x23aa1b] of Object.entries(_0x328dbb)) {
        if (_0x23aa1b !== undefined) {
          _0x2d0c46[_0x4daa81] = String(_0x23aa1b);
        }
      }
    }
  } catch {}
  return _0x2d0c46;
}
const hasHeader = (_0x589393, _0x11e2f6) =>
  Object.keys(_0x589393).some(
    (_0x33be41) => _0x33be41.toLowerCase() === _0x11e2f6,
  );
function shouldGzip(_0x49c6d5, _0x5df69a, _0x2b0d3a, _0x3ed082) {
  return (
    String(_0x5df69a ?? "GET").toUpperCase() === "POST" &&
    _0x2b0d3a >= REQ_GZIP_MIN_BYTES &&
    !_0x3ed082
  );
}
export async function gzipInit(_0x2239f6) {
  const _0x5a9f6b = rawBodyOf(_0x2239f6?.body);
  if (!_0x5a9f6b) {
    return null;
  }
  const _0x372ff9 = headerObject(_0x2239f6?.headers);
  if (
    !shouldGzip(
      true,
      _0x2239f6?.method,
      _0x5a9f6b.length,
      hasHeader(_0x372ff9, "content-encoding"),
    )
  ) {
    return null;
  }
  let _0x4d38cb;
  try {
    _0x4d38cb = await gzipAsync(_0x5a9f6b, {
      level: REQ_GZIP_LEVEL,
    });
  } catch {
    return null;
  }
  for (const _0x371fbd of Object.keys(_0x372ff9)) {
    if (_0x371fbd.toLowerCase() === "content-length") {
      delete _0x372ff9[_0x371fbd];
    }
  }
  _0x372ff9["Content-Encoding"] = "gzip";
  _0x372ff9[REQ_RAW_BYTES_HEADER] = String(_0x5a9f6b.length);
  return {
    ..._0x2239f6,
    body: _0x4d38cb,
    headers: _0x372ff9,
  };
}
export const screenshotPart = (_0x5d674e) => ({
  type: "image_url",
  image_url: {
    url: "data:image/jpeg;base64," + _0x5d674e,
  },
});
