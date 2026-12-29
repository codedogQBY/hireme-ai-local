import { bareHost } from "./chunk_bareHost.js";
import net from "net";
export { net };
const PROXY_IPS = ["47.115.41.141"];
const skipHostname = () => ({
  checkServerIdentity: () => undefined,
});
const noVerify = () => ({
  rejectUnauthorized: false,
});
export const LEGACY = {
  ai_proxy: skipHostname,
  ai_classifier: skipHostname,
  custom_api: skipHostname,
  solver: skipHostname,
  review: skipHostname,
  asr_proxy: noVerify,
  asr_bridge: noVerify,
  relay: (_0xa9ae18) => {
    if (
      _0xa9ae18 &&
      _0xa9ae18.protocol === "wss:" &&
      net.isIP(bareHost(_0xa9ae18.hostname)) !== 0
    ) {
      return noVerify();
    }
    return {};
  },
};
export function isPinnedHost(_0x5a644d) {
  return PROXY_IPS.includes(bareHost(_0x5a644d));
}
