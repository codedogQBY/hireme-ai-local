export const QUIT_UPLOAD_FLUSH_MS = 12000;
const QUIT_MIC_UPLOAD_MS = 60000;
export class QuitUploads {
  constructor(_0x33d4cb) {
    this.deps = _0x33d4cb;
  }
  callOff = null;
  waiting = null;
  wait() {
    this.waiting ??= this.uploadsOrReopened().finally(() => {
      this.callOff = this.waiting = null;
    });
    return this.waiting;
  }
  reopened() {
    this.callOff?.();
  }
  uploadsOrReopened() {
    const _0x2fd4e = new Promise((_0x11b859) => {
      this.callOff = () => _0x11b859(false);
    });
    return Promise.race([_0x2fd4e, this.uploads().then(() => true)]);
  }
  async uploads() {
    const {
      platform: _0x18c4ff,
      flush: _0x67b3f0,
      micUploading: _0x3455bc,
      micDone: _0x2b7eef,
      hideWindows: _0x3b2a89,
    } = this.deps;
    const _0x2c802c = [_0x67b3f0(QUIT_UPLOAD_FLUSH_MS)];
    if (_0x18c4ff === "win32" && _0x3455bc()) {
      _0x3b2a89();
      _0x2c802c.push(_0x2b7eef(QUIT_MIC_UPLOAD_MS));
    }
    await Promise.all(_0x2c802c);
  }
}
