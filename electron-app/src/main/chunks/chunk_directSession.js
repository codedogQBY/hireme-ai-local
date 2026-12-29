import { electron } from "./chunk_electron.js";
let directSession = null;
export function getDirectSession() {
  directSession ??= (async () => {
    const _0x133cd1 = electron.session.fromPartition("api-direct", {
      cache: false,
    });
    await _0x133cd1.setProxy({
      mode: "direct",
    });
    return _0x133cd1;
  })();
  return directSession;
}
