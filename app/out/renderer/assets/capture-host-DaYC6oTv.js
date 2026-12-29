import {
  c as e,
  R as t,
  o,
  b as r,
  a as n,
  H as c,
  C as a,
} from "./capture-host-core-KRIbOHrs.js";
const s = window.hmHost;
let i = null,
  u = null,
  l = 0,
  p = null;
function m(e) {
  try {
    e.getTracks().forEach((e) => e.stop());
  } catch {}
}
function h(e) {
  ((e.epoch = 0),
    e.stopWatching?.(),
    (e.stopWatching = null),
    e.graph.release());
}
function f() {
  const e = u;
  ((u = null), e && (clearTimeout(e.timer), h(e.feed)));
}
function g() {
  const e = p;
  if (((p = null), e)) {
    e.processor.onaudioprocess = null;
    try {
      e.processor.disconnect();
    } catch {}
    (e.context.close().catch(() => {}), m(e.stream));
  }
}
function d() {
  const e = i;
  ((i = null), g(), e && h(e));
}
const k = window;
((k.__hmHost = {
  acquire: async function (e) {
    const t = "mic" === e?.source ? "mic" : "loopback",
      o = ++l,
      i = [],
      p = (e, t) => {
        i.push({
          name: String(t?.name || "Error").slice(0, 60),
          message: String(t?.message || t).slice(0, 200),
        });
      };
    let g;
    try {
      g =
        "mic" === t
          ? await navigator.mediaDevices.getUserMedia(r)
          : await n({ onFail: p });
    } catch (S) {
      return ("mic" === t && p(0, S), { ok: !1, attempts: i });
    }
    if (!g) return { ok: !1, attempts: i };
    if (
      (g.getVideoTracks().forEach((e) => e.stop()),
      0 === g.getAudioTracks().length)
    )
      return (m(g), { ok: !1, attempts: i, noAudio: !0 });
    if (o !== l) return (m(g), { ok: !1, attempts: i, noPcm: "replaced" });
    f();
    let d = () => {};
    const k = new Promise((e) => {
        d = () => e(!0);
      }),
      w = (function () {
        const e = { graph: null, epoch: 0, early: [], stopWatching: null };
        return (
          (e.graph = new a({
            sendPcm: (t) => {
              e.epoch > 0 ? s.sendPcm(t, e.epoch) : d();
            },
            sendEvent: (t) => {
              e.epoch > 0
                ? s.event(t, e.epoch)
                : e.early.length < 8 && e.early.push(t);
            },
            isRecording: () => e.epoch > 0,
            platform: "win32",
            testMode: !1,
          })),
          e
        );
      })();
    ((w.graph.mediaStreamRef.current = g),
      (w.graph.captureSourceRef.current = t));
    const P = performance.now();
    let M, T;
    try {
      M = w.graph.openCaptureGraph(g);
    } catch (_) {
      return (
        h(w),
        {
          ok: !1,
          attempts: i,
          noPcm: `graph ${String(_?.message || _).slice(0, 80)}`,
        }
      );
    }
    "running" !== M.state && M.resume().catch(() => {});
    const y = await Promise.race([
      k,
      new Promise((e) => {
        T = setTimeout(() => e(!1), c.FIRST_PCM_MS);
      }),
    ]);
    if ((clearTimeout(T), o !== l))
      return (h(w), { ok: !1, attempts: i, noPcm: "replaced" });
    if (!y) {
      const e = M.state;
      return (
        h(w),
        {
          ok: !1,
          attempts: i,
          noPcm: `no pcm in ${c.FIRST_PCM_MS} ms (ctx ${e})`,
        }
      );
    }
    return (
      (u = {
        feed: w,
        timer: setTimeout(() => {
          u?.feed === w && f();
        }, c.ACQUISITION_EXPIRY_MS),
      }),
      {
        ok: !0,
        label: g.getAudioTracks()[0]?.label || "",
        firstPcmMs: Math.round(performance.now() - P),
      }
    );
  },
  open: function (e) {
    const t = u;
    if (!t) return "fail:no-acquisition";
    (clearTimeout(t.timer), (u = null), d());
    const o = t.feed;
    ((o.epoch = e), (i = o));
    for (const r of o.early.splice(0)) s.event(r, e);
    return (
      (o.stopWatching = o.graph.watchOutputs()),
      `ok:${o.graph.audioContextRef.current?.state ?? "none"}`
    );
  },
  openMic: async function (e) {
    if (!i || e !== i.epoch) return "fail:not-open";
    let r;
    g();
    try {
      r = await navigator.mediaDevices.getUserMedia(t);
    } catch (n) {
      return `fail:mic ${n?.name || n}`;
    }
    if (!i || e !== i.epoch) return (m(r), "fail:replaced");
    try {
      const t = o(
        r,
        (t) => s.sendMicPcm(t, e),
        (t) => s.event(t, e),
      );
      p = { stream: r, context: t.context, processor: t.processor };
    } catch (n) {
      return (m(r), `fail:tap ${n?.message || n}`);
    }
    return `ok:${r.getAudioTracks()[0]?.label || ""}`;
  },
  closeMic: () => (g(), "ok"),
  stop: () => (d(), "ok"),
  release: () => (f(), "ok"),
}),
  (k.__hmRebuildCapture = e((e) =>
    i ? i.graph.rebuildCaptureOnce(e) : Promise.resolve("fail:not-recording"),
  )),
  (k.__hmSwitchCaptureToMic = () =>
    i ? i.graph.switchCaptureToMic() : Promise.resolve("fail:not-recording")));
