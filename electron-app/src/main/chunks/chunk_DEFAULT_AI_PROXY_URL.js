export const DEFAULT_AI_PROXY_URL = "https://47.115.41.141/ai";
const AI_PROXY_URL = process.env.AI_PROXY_URL || DEFAULT_AI_PROXY_URL;
export const PROXY_BASE_URL = AI_PROXY_URL + "/compatible-mode/v1";
export const SOLVE_STREAM_IDLE_MS = 20000;
