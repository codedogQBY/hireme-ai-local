import socksProxyAgent from "socks-proxy-agent";
export { socksProxyAgent };
let injectedProxyUrl = "";
export function setProxyForCustomApi(_0x5a9a4e) {
  injectedProxyUrl = _0x5a9a4e || "";
}
export function resolveProxyUrl() {
  return (
    injectedProxyUrl ||
    process.env.HTTPS_PROXY ||
    process.env.https_proxy ||
    process.env.HTTP_PROXY ||
    process.env.http_proxy ||
    process.env.ALL_PROXY ||
    process.env.all_proxy ||
    ""
  );
}
export const DASHSCOPE_MODEL = "qwen3.5-flash";
export const OPENAI_MODEL = "gpt-4.1-mini";
export const DEEPSEEK_CODE_MODEL = "deepseek-v4-flash";
export const CLAUDE_CODE_MODEL = "claude-sonnet-4-20250514";
