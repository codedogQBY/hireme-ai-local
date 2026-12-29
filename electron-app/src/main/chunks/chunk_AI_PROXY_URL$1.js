import { DEFAULT_AI_PROXY_URL } from "./chunk_DEFAULT_AI_PROXY_URL.js";
const AI_PROXY_URL$1 = process.env.AI_PROXY_URL || DEFAULT_AI_PROXY_URL;
export const PROXY_WS_URL =
  AI_PROXY_URL$1.replace("http://", "ws://").replace("https://", "wss://") +
  "/ws/asr";
