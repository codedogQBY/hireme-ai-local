import { ZH_LOGISTICS } from "./chunk_ZH_WHO.js";
import { EN_LOGISTICS, ZH_NEUTRAL } from "./chunk_ZH_NEUTRAL.js";
const LOGISTICS_MAX_CHARS = 30;
const EN_NEUTRAL =
  /^(?:(?:ok|okay|hello|hi|hey|alright|all right|sure|great|good|sorry|yes|yeah|um|uh|so|thanks|thank you|right)(?: |$))+$/;
const CLAUSE_SPLIT = /[\p{P}\p{S}]+/u;
function contentLength(_0x5cd2bc) {
  return (typeof _0x5cd2bc === "string" ? _0x5cd2bc : "").replace(
    /[\s\p{P}\p{S}]/gu,
    "",
  ).length;
}
export function isLogisticsTurn(_0x1c4d9d) {
  if (typeof _0x1c4d9d !== "string") {
    return false;
  }
  const _0x7ac21e = _0x1c4d9d.trim().replace(/['’`]/g, "");
  if (!_0x7ac21e) {
    return false;
  }
  const _0x32ad29 = contentLength(_0x7ac21e);
  if (_0x32ad29 === 0 || _0x32ad29 > LOGISTICS_MAX_CHARS) {
    return false;
  }
  let _0x189ac8 = 0;
  for (const _0x443098 of _0x7ac21e.split(CLAUSE_SPLIT)) {
    const _0x121f81 = _0x443098.toLowerCase().replace(/\s+/g, " ").trim();
    if (!_0x121f81) {
      continue;
    }
    const _0x9c5648 = _0x121f81.replace(/ /g, "");
    if (ZH_LOGISTICS.test(_0x9c5648) || EN_LOGISTICS.test(_0x121f81)) {
      _0x189ac8++;
      continue;
    }
    if (ZH_NEUTRAL.test(_0x9c5648) || EN_NEUTRAL.test(_0x121f81)) {
      continue;
    }
    return false;
  }
  return _0x189ac8 > 0;
}
