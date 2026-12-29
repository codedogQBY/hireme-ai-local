import { ASR_UNREACHABLE_CODE } from "./chunk_ASR_UNREACHABLE_CODE.js";
import { CAPTURE_ABORTED_ERROR } from "./chunk_CAPTURE_ABORTED_ERROR.js";
export function asrDownMessage(_0x435834, _0x2e4ffd) {
  if (_0x435834 === "blocked") {
    if (_0x2e4ffd) {
      return "Your network is blocking the voice connection (VPN / accelerator / security software). Turn it off or switch networks; it reconnects by itself.";
    } else {
      return "语音连接被网络拦截（VPN / 加速器 / 安全软件），请关闭它或换一个网络，会自动重连";
    }
  }
  if (_0x2e4ffd) {
    return "Speech recognition disconnected, reconnecting…";
  } else {
    return "语音识别连接中断，正在自动重连…";
  }
}
export const CAPTURE_RUNNING_ERROR = "Audio capture is already running";
const CAPTURE_STARTING_ERROR = "Audio capture is already starting";
const ABORTED_START_WAIT_MS = 20000;
class StartAttempt {
  aborted = false;
  aborters = [];
  check() {
    if (this.aborted) {
      throw new Error(CAPTURE_ABORTED_ERROR);
    }
  }
  onAbort(_0x580d5b) {
    if (this.aborted) {
      try {
        _0x580d5b();
      } catch {}
      return;
    }
    this.aborters.push(_0x580d5b);
  }
  abort() {
    if (this.aborted) {
      return;
    }
    this.aborted = true;
    for (const _0x3112b2 of this.aborters.splice(0)) {
      try {
        _0x3112b2();
      } catch {}
    }
  }
}
export function captureStartErrorCode(_0x288263) {
  const _0x3efb5d = _0x288263?.message;
  if (_0x3efb5d === CAPTURE_RUNNING_ERROR) {
    return "running";
  }
  if (_0x3efb5d === CAPTURE_STARTING_ERROR) {
    return "starting";
  }
  if (_0x3efb5d === CAPTURE_ABORTED_ERROR) {
    return "aborted";
  }
  if (_0x288263?.code === ASR_UNREACHABLE_CODE) {
    return ASR_UNREACHABLE_CODE;
  }
}
export class CaptureStartGate {
  constructor(_0x30ade6 = ABORTED_START_WAIT_MS) {
    this.waitMs = _0x30ade6;
  }
  current = null;
  waiter = null;
  get isStarting() {
    return this.current !== null || this.waiter !== null;
  }
  async run(_0x1d7694, _0x37f6f0) {
    const _0x5c963f = this.current;
    if (_0x5c963f || this.waiter) {
      if (!_0x5c963f || this.waiter || !_0x5c963f.attempt.aborted) {
        throw new Error(CAPTURE_STARTING_ERROR);
      }
      const _0x339600 = new StartAttempt();
      this.waiter = _0x339600;
      let _0x1e18a3;
      try {
        await Promise.race([
          _0x5c963f.settled,
          new Promise((_0x17172e) => {
            _0x1e18a3 = setTimeout(_0x17172e, this.waitMs);
          }),
        ]);
      } finally {
        clearTimeout(_0x1e18a3);
        this.waiter = null;
      }
      _0x339600.check();
      if (this.current) {
        throw new Error(CAPTURE_STARTING_ERROR);
      }
      _0x1d7694();
      return this.begin(_0x339600, _0x37f6f0);
    }
    _0x1d7694();
    return this.begin(new StartAttempt(), _0x37f6f0);
  }
  abort() {
    let _0x3ecda7 = false;
    if (this.current) {
      this.current.attempt.abort();
      _0x3ecda7 = true;
    }
    if (this.waiter) {
      this.waiter.abort();
      _0x3ecda7 = true;
    }
    return _0x3ecda7;
  }
  async begin(_0x8f3c57, _0x5ec53d) {
    let _0x3a0f27 = () => {};
    const _0x11af9f = new Promise((_0x1bc4c6) => {
      _0x3a0f27 = _0x1bc4c6;
    });
    this.current = {
      attempt: _0x8f3c57,
      settled: _0x11af9f,
    };
    try {
      return await _0x5ec53d(_0x8f3c57);
    } finally {
      this.current = null;
      _0x3a0f27();
    }
  }
}
