import { moveOfferApplies } from "./chunk_moveOfferApplies.js";
function isTranslocated(_0x3f171d) {
  return (
    typeof _0x3f171d === "string" && _0x3f171d.includes("/AppTranslocation/")
  );
}
function isOnMountedVolume(_0xb04bbf) {
  return typeof _0xb04bbf === "string" && _0xb04bbf.startsWith("/Volumes/");
}
function isApplicationsPath(_0x4460b1) {
  if (typeof _0x4460b1 !== "string" || !_0x4460b1.startsWith("/")) {
    return false;
  }
  return _0x4460b1.split("/").slice(0, -1).includes("Applications");
}
export function appLocationState(_0x481981) {
  const _0x3a5ca5 = {
    offerMove: false,
    reason: null,
  };
  if (
    !moveOfferApplies(_0x481981) ||
    typeof _0x481981.bundlePath !== "string" ||
    !_0x481981.bundlePath.endsWith(".app")
  ) {
    return _0x3a5ca5;
  }
  if (isTranslocated(_0x481981.bundlePath)) {
    return {
      offerMove: true,
      reason: "translocated",
    };
  }
  const _0x197c1a =
    typeof _0x481981.inApplications === "boolean"
      ? _0x481981.inApplications
      : isApplicationsPath(_0x481981.bundlePath);
  if (_0x197c1a) {
    return _0x3a5ca5;
  }
  return {
    offerMove: true,
    reason: isOnMountedVolume(_0x481981.bundlePath) ? "disk_image" : "outside",
  };
}
