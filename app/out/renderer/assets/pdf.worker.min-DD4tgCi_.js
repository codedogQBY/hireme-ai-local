function e(e) {
  return new Worker(
    "" + new URL("pdf.worker.min-7083U8nW.js", import.meta.url).href,
    { name: e?.name },
  );
}
export { e as default };
