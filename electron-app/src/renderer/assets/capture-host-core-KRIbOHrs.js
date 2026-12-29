const t = 16e3;
function e(t) {
  let e = 1,
    r = 1;
  const s = (t * t) / 4;
  for (
    let n = 1;
    n < 64 && ((r *= s / (n * n)), (e += r), !(r < 1e-17 * e));
    n++
  );
  return e;
}
class r {
  inRate;
  l;
  m;
  phases;
  taps;
  table;
  passthrough;
  buf;
  bufLen;
  base = 0;
  phase = 0;
  scratch;
  constructor(e) {
    if (!Number.isFinite(e) || e < 1)
      throw new Error(`pcm16k: bad input rate ${e}`);
    const r = Math.round(e);
    this.inRate = r;
    const s = (function (t, e) {
      for (; e; ) [t, e] = [e, t % e];
      return t;
    })(r, t);
    ((this.l = t / s),
      (this.m = r / s),
      (this.passthrough = r === t),
      (this.phases = Math.min(this.l, 1024)));
    const n = Math.min(r, t),
      a = (0.46875 * n) / r,
      i = (2 * Math.PI * 0.075 * n) / r;
    ((this.taps = this.passthrough
      ? 0
      : 2 * Math.ceil(57.05 / (2.285 * i) / 2)),
      (this.table = this.passthrough
        ? new Float32Array(0)
        : this.buildTable(a)),
      (this.buf = new Float32Array(Math.max(this.taps, 1) + 4096)),
      (this.bufLen = Math.max(this.taps / 2 - 1, 0)),
      (this.scratch = new Int16Array(4096)));
  }
  buildTable(t) {
    const r = this.taps / 2,
      s = 6.20426,
      n = e(s),
      a = new Float32Array(this.phases * this.taps),
      i = new Float64Array(this.taps);
    for (let c = 0; c < this.phases; c++) {
      const o = c / this.phases;
      let u = 0;
      for (let a = 0; a < this.taps; a++) {
        const c = o + r - 1 - a,
          h = 2 * t * c,
          l = 0 === h ? 1 : Math.sin(Math.PI * h) / (Math.PI * h),
          f = c / r,
          d = Math.abs(f) >= 1 ? 0 : e(s * Math.sqrt(1 - f * f)) / n;
        ((i[a] = 2 * t * l * d), (u += i[a]));
      }
      for (let t = 0; t < this.taps; t++) a[c * this.taps + t] = i[t] / u;
    }
    return a;
  }
  process(t) {
    if (this.passthrough) {
      const e = new Int16Array(t.length);
      for (let r = 0; r < t.length; r++) e[r] = s(t[r]);
      return e;
    }
    const e = this.bufLen + t.length;
    if (e > this.buf.length) {
      const t = new Float32Array(e + 4096);
      (t.set(this.buf.subarray(0, this.bufLen)), (this.buf = t));
    }
    (this.buf.set(t, this.bufLen), (this.bufLen = e));
    const { taps: r, table: n, l: a, m: i, phases: c, buf: o } = this,
      u = Math.floor(i / a),
      h = i % a,
      l = Math.max(
        0,
        Math.ceil(((this.bufLen - r + 1 - this.base) * a - this.phase) / i),
      );
    this.scratch.length < l && (this.scratch = new Int16Array(l + 1024));
    const f = this.scratch;
    let d = this.base,
      p = this.phase,
      m = 0;
    for (; d + r <= this.bufLen; ) {
      const t = (c === a ? p : Math.floor((p * c) / a)) * r;
      let e = 0;
      for (let s = 0; s < r; s++) e += o[d + s] * n[t + s];
      ((f[m++] = s(e)), (d += u), (p += h), p >= a && ((p -= a), d++));
    }
    const g = Math.min(d, this.bufLen);
    return (
      o.copyWithin(0, g, this.bufLen),
      (this.bufLen -= g),
      (this.base = d - g),
      (this.phase = p),
      f.slice(0, m)
    );
  }
}
function s(t) {
  const e = t < -1 ? -1 : t > 1 ? 1 : t;
  return e < 0 ? 32768 * e : 32767 * e;
}
function n(t, e, s) {
  const n = new r(t.sampleRate),
    a = t.createMediaStreamSource(e),
    i = t.createScriptProcessor(2048, 1, 1);
  ((i.onaudioprocess = (t) => {
    const e = n.process(t.inputBuffer.getChannelData(0));
    e.length > 0 && s(e.buffer);
  }),
    a.connect(i));
  const c = t.createGain();
  return ((c.gain.value = 0), i.connect(c), c.connect(t.destination), i);
}
function a(t, e = 3e4) {
  let r = null,
    s = null,
    n = Promise.resolve();
  const a = (s) => {
    const a = Promise.resolve()
      .then(() => t(s))
      .finally(() => {
        r === a && (r = null);
      });
    return (
      (r = a),
      (n = new Promise((t) => {
        (a.then(
          () => t(),
          () => t(),
        ),
          setTimeout(() => {
            (r === a && (r = null), t());
          }, e));
      })),
      a
    );
  };
  return (t) => {
    if (!r) return a(t);
    if (!t?.reacquire) return r;
    if (!s) {
      const e = () => (r ? n.then(e) : ((s = null), a(t)));
      s = n.then(e);
    }
    return s;
  };
}
function i(t) {
  if (!t) return "";
  const e = (function (t) {
    const e = t.indexOf(" - ");
    return (e >= 0 ? t.slice(e + 3) : t).trim();
  })(t.label || "");
  return e ? `n:${e}` : t.groupId ? `g:${t.groupId}` : "";
}
function c(t) {
  return `n=${t.count} comm=${t.commDiffers < 0 ? "?" : t.commDiffers}`;
}
const o = {
    audio: { sampleRate: 16e3, channelCount: 1, echoCancellation: !0 },
    video: !1,
  },
  u = {
    audio: { echoCancellation: !0, noiseSuppression: !0, autoGainControl: !0 },
    video: !1,
  };
function h(t) {
  return "NotReadableError" === t || "AbortError" === t;
}
async function l(t = {}) {
  let e = null;
  for (let s = 1; s <= 2 && !e && !t.cancelled?.(); s++)
    try {
      e = await navigator.mediaDevices.getDisplayMedia({
        audio: !0,
        video: !0,
      });
    } catch (r) {
      const e = r?.name;
      if ((await t.onFail?.(s, r), !h(e))) throw r;
      s < 2 && (await new Promise((t) => setTimeout(t, 1500)));
    }
  return e;
}
function f(t, e, r) {
  const s = new AudioContext();
  let a;
  try {
    a = n(s, t, (t) => {
      try {
        e(t);
      } catch {}
    });
  } catch (i) {
    throw (s.close().catch(() => {}), i);
  }
  return (
    r({ type: "sample-rate", detail: `mic=${s.sampleRate}` }),
    { context: s, processor: a }
  );
}
class d {
  mediaStreamRef;
  audioContextRef;
  processorRef;
  captureSourceRef;
  opts;
  constructor(t) {
    this.opts = t;
    const e = t.refs ?? {
      stream: { current: null },
      context: { current: null },
      processor: { current: null },
      source: { current: "" },
    };
    ((this.mediaStreamRef = e.stream),
      (this.audioContextRef = e.context),
      (this.processorRef = e.processor),
      (this.captureSourceRef = e.source));
  }
  armCaptureGuards(t, e) {
    let r = 0;
    t.onstatechange = () => {
      if (
        this.audioContextRef.current !== t ||
        "running" === t.state ||
        "closed" === t.state
      )
        return;
      const e = Date.now();
      e - r < 1e3 ||
        ((r = e),
        this.opts.sendEvent({
          type: `context-${t.state}`,
          detail: `vis=${document.visibilityState}`,
        }),
        t.resume().catch(() => {}));
    };
    const s = e.getAudioTracks()[0];
    s &&
      ((s.onended = () => {
        this.mediaStreamRef.current === e &&
          this.opts.sendEvent({ type: "track-ended", detail: s.label });
      }),
      (s.onmute = () => {
        this.mediaStreamRef.current === e &&
          this.opts.sendEvent({ type: "track-muted", detail: s.label });
      }));
  }
  openCaptureGraph(t) {
    const e = new AudioContext();
    return (
      (this.audioContextRef.current = e),
      (this.processorRef.current = n(e, t, (t) => this.opts.sendPcm(t))),
      this.opts.sendEvent({
        type: "sample-rate",
        detail: `feed=${e.sampleRate}`,
      }),
      this.armCaptureGuards(e, t),
      e
    );
  }
  async buildCaptureGraph(t) {
    const e = this.processorRef.current;
    if (e) {
      e.onaudioprocess = null;
      try {
        e.disconnect();
      } catch {}
    }
    const r = this.audioContextRef.current;
    r && ((r.onstatechange = null), r.close().catch(() => {}));
    const s = this.openCaptureGraph(t);
    return ("running" !== s.state && (await s.resume().catch(() => {})), s);
  }
  release() {
    this.captureSourceRef.current = "";
    const t = this.processorRef.current;
    if (((this.processorRef.current = null), t)) {
      t.onaudioprocess = null;
      try {
        t.disconnect();
      } catch {}
    }
    const e = this.audioContextRef.current;
    ((this.audioContextRef.current = null),
      e && ((e.onstatechange = null), e.close().catch(() => {})));
    const r = this.mediaStreamRef.current;
    if (((this.mediaStreamRef.current = null), r))
      try {
        r.getTracks().forEach((t) => t.stop());
      } catch {}
  }
  openCaptureMic() {
    return navigator.mediaDevices.getUserMedia(o);
  }
  async rebuildCaptureOnce(t) {
    let e = this.mediaStreamRef.current;
    if (!this.opts.isRecording() || !e) return "fail:not-recording";
    const r = `ctx=${this.audioContextRef.current?.state ?? "none"} track=${e.getAudioTracks()[0]?.readyState ?? "none"} vis=${document.visibilityState}`;
    try {
      const s =
        !0 === t?.reacquire && "loopback" === this.captureSourceRef.current;
      if (s || "live" !== e.getAudioTracks()[0]?.readyState) {
        const t = "mic" === this.captureSourceRef.current;
        if (!t && this.opts.testMode) return `fail:track-ended ${r}`;
        const s = t
          ? await this.openCaptureMic()
          : await navigator.mediaDevices.getDisplayMedia({
              audio: !0,
              video: !0,
            });
        if (
          (s.getVideoTracks().forEach((t) => t.stop()),
          0 === s.getAudioTracks().length ||
            !this.opts.isRecording() ||
            this.mediaStreamRef.current !== e)
        )
          return (
            s.getTracks().forEach((t) => t.stop()),
            `fail:reacquire ${r}`
          );
        (e.getTracks().forEach((t) => t.stop()),
          (e = s),
          (this.mediaStreamRef.current = s));
      }
      return `ok:${(await this.buildCaptureGraph(e)).state}${s ? " reacquired" : ""} was ${r}`;
    } catch (s) {
      return `fail:${s?.message || s} ${r}`;
    }
  }
  async switchCaptureToMic() {
    const t = this.mediaStreamRef.current;
    if (!this.opts.isRecording() || !t) return "fail:not-recording";
    if ("loopback" !== this.captureSourceRef.current)
      return `fail:source ${this.captureSourceRef.current || "none"}`;
    let e;
    try {
      e = await this.openCaptureMic();
    } catch (r) {
      return `fail:mic ${r?.name || r}`;
    }
    return this.opts.isRecording() &&
      this.mediaStreamRef.current === t &&
      0 !== e.getAudioTracks().length
      ? ((this.mediaStreamRef.current = e),
        (this.captureSourceRef.current = "mic"),
        await this.buildCaptureGraph(e).catch((t) => {}),
        t.getTracks().forEach((t) => t.stop()),
        `ok:${e.getAudioTracks()[0]?.label || ""}`)
      : (e.getTracks().forEach((t) => t.stop()), "fail:replaced");
  }
  watchOutputs() {
    const t = navigator.mediaDevices;
    if (!t?.addEventListener) return () => {};
    let e = !0,
      r = null,
      s = null;
    const n = async () =>
      (function (t) {
        const e = t.filter((t) => "audiooutput" === t.kind),
          r = e.find((t) => "default" === t.deviceId),
          s = e.find((t) => "communications" === t.deviceId),
          n = i(r),
          a = i(s);
        return {
          count: e.filter(
            (t) => "default" !== t.deviceId && "communications" !== t.deviceId,
          ).length,
          defaultKey: n,
          commDiffers:
            n && a && n.slice(0, 2) === a.slice(0, 2) ? (n === a ? 0 : 1) : -1,
        };
      })(await t.enumerateDevices());
    n()
      .then((t) => {
        e &&
          "loopback" === this.captureSourceRef.current &&
          ((s = t.defaultKey),
          this.opts.sendEvent({ type: "outputs", detail: c(t) }));
      })
      .catch(() => {});
    const a = () => {
      (r && clearTimeout(r),
        (r = setTimeout(() => {
          ((r = null),
            n()
              .then((t) => {
                if (!e || "loopback" !== this.captureSourceRef.current) return;
                const r = null !== s && t.defaultKey !== s;
                ((s = t.defaultKey),
                  this.opts.sendEvent({
                    type: r ? "output-changed" : "devicechange",
                    detail: c(t),
                  }));
              })
              .catch(() => {}));
        }, 800)));
    };
    return (
      t.addEventListener("devicechange", a),
      () => {
        ((e = !1),
          r && clearTimeout(r),
          t.removeEventListener("devicechange", a));
      }
    );
  }
}
const p = { ACQUISITION_EXPIRY_MS: 3e4, FIRST_PCM_MS: 2e3 };
function m(t) {
  return (
    !!t && !1 === t.ok && "host" === t.kind && "acquire:no-answer" === t.reason
  );
}
export {
  d as C,
  p as H,
  t as P,
  u as R,
  l as a,
  o as b,
  a as c,
  m as h,
  f as o,
  n as t,
};
