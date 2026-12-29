export const SOLVE_STREAM_IDLE_MS_CUSTOM = 60000;
export class SolveStreamStallError extends Error {
  streamStall = true;
  constructor(_0x5b28e0, _0x3cf5af) {
    super(
      _0x5b28e0 + " timeout: no data for " + Math.round(_0x3cf5af / 1000) + "s",
    );
    this.name = "SolveStreamStallError";
  }
}
export async function* iterateWithIdleTimeout(
  _0x3587d8,
  _0x9098ed,
  _0x7601ec,
  _0x490d4d,
) {
  const _0x37a04f = _0x3587d8[Symbol.asyncIterator]();
  let _0x5428a1;
  let _0x50926f = false;
  try {
    while (true) {
      const _0x526dc7 = new Promise((_0xa6e72d, _0x4cebe0) => {
        _0x5428a1 = setTimeout(
          () => _0x4cebe0(new SolveStreamStallError(_0x7601ec, _0x9098ed)),
          _0x9098ed,
        );
      });
      let _0x4f0d67;
      try {
        _0x4f0d67 = await Promise.race([_0x37a04f.next(), _0x526dc7]);
      } finally {
        clearTimeout(_0x5428a1);
      }
      if (_0x4f0d67.done) {
        _0x50926f = true;
        return;
      }
      yield _0x4f0d67.value;
    }
  } finally {
    clearTimeout(_0x5428a1);
    if (!_0x50926f) {
      try {
        _0x490d4d();
      } catch {}
      try {
        Promise.resolve(_0x37a04f.return?.()).catch(() => {});
      } catch {}
    }
  }
}
