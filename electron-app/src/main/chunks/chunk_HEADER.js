export const HEADER = 44;
export const WAV_HEADER_BYTES = HEADER;
export function wavHeader(_0x462198) {
  const _0x28b5e4 = Buffer.alloc(HEADER);
  _0x28b5e4.write("RIFF", 0);
  _0x28b5e4.writeUInt32LE(36 + _0x462198, 4);
  _0x28b5e4.write("WAVEfmt ", 8);
  _0x28b5e4.writeUInt32LE(16, 16);
  _0x28b5e4.writeUInt16LE(1, 20);
  _0x28b5e4.writeUInt16LE(1, 22);
  _0x28b5e4.writeUInt32LE(16000, 24);
  _0x28b5e4.writeUInt32LE(32000, 28);
  _0x28b5e4.writeUInt16LE(2, 32);
  _0x28b5e4.writeUInt16LE(16, 34);
  _0x28b5e4.write("data", 36);
  _0x28b5e4.writeUInt32LE(_0x462198, 40);
  return _0x28b5e4;
}
export const infoFile = (_0x433191) => _0x433191.replace(/\.wav$/, ".json");
export const opusFile = (_0x5320d6) => _0x5320d6.replace(/\.wav$/, ".webm");
export const UPLOAD_MAX_ATTEMPTS = 3;
export const isTransientStatus = (_0x439184) =>
  _0x439184 >= 500 || _0x439184 === 429 || _0x439184 === 408;
