const APP_GUID = "a676006a-3c40-5f43-8014-e2ee3598d8ac";
export const REG_SOURCES = ["HKLM", "HKCU"];
export const REG_KEY_KINDS = ["uninstall", "install"];
export function regKeyOf(_0x1cf279, _0x58e416) {
  if (_0x58e416 === "uninstall") {
    return (
      _0x1cf279 +
      "\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\" +
      APP_GUID
    );
  } else {
    return _0x1cf279 + "\\Software\\" + APP_GUID;
  }
}
export function regExportArgs(_0x39006f, _0x25f117, _0x63c92e) {
  return ["export", regKeyOf(_0x39006f, _0x25f117), _0x63c92e, "/y", "/reg:64"];
}
