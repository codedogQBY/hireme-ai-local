const e = 16e3,
  t = {
    codec: "opus",
    sampleRate: e,
    numberOfChannels: 1,
    bitrate: 24e3,
    opus: { application: "voip", frameDuration: 6e4 },
  };
async function n(n) {
  const o = window.electronAPI.recording;
  if (
    "undefined" == typeof AudioEncoder ||
    !(await AudioEncoder.isConfigSupported(t)).supported
  )
    return "no opus encoder";
  let r = [],
    a = "";
  const s = new AudioEncoder({
      output: (e) => {
        const t = new Uint8Array(e.byteLength);
        (e.copyTo(t), r.push(t));
      },
      error: (e) => {
        a = e.message || "encoder error";
      },
    }),
    c = async () => {
      const e = r;
      if (((r = []), !e.length)) return !0;
      const t = new Uint8Array(e.reduce((e, t) => e + t.length, 0));
      let a = 0;
      for (const n of e) (t.set(n, a), (a += n.length));
      return o.packets(
        n,
        e.map((e) => e.length),
        t,
      );
    };
  try {
    s.configure(t);
    for (let t = 0; ; ) {
      const r = await o.pcm(n);
      if (!r) return "stopped";
      if (!r.byteLength) break;
      const i = r.byteLength / 2,
        u = new AudioData({
          format: "s16",
          sampleRate: e,
          numberOfChannels: 1,
          numberOfFrames: i,
          timestamp: (t / e) * 1e6,
          data: r,
        });
      for (s.encode(u), u.close(), t += i; !a && s.encodeQueueSize > 1; )
        await new Promise((e) =>
          s.addEventListener("dequeue", e, { once: !0 }),
        );
      if (a) return a;
      if (!(await c())) return "stopped";
    }
    return (await s.flush(), a || ((await c()) ? "ok" : "stopped"));
  } catch (i) {
    return a || i.message || "encoder error";
  } finally {
    "closed" !== s.state && s.close();
  }
}
export { n as encodeRecording };
