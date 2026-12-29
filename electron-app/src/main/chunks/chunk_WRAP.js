const WRAP = String.raw`\s"'\x60<>()\[\]{}“”‘’「」『』《》【】`;
export const URL_IN_TEXT = new RegExp(
  String.raw`https?:\/\/[^${WRAP},;]+`,
  "i",
);
export const EDGE = new RegExp(String.raw`^[${WRAP}]+|[${WRAP},;]+$`, "g");
export function fold(_0x39789f) {
  return (_0x39789f || "")
    .normalize("NFKC")
    .replace(/[​-‍⁠﻿]/g, "")
    .replace(/。/g, ".")
    .trim();
}
export function isBareHost(_0x1f1d51) {
  try {
    return new URL(_0x1f1d51).pathname.replace(/\/+$/, "") === "";
  } catch {
    return false;
  }
}
