import { path } from "./chunk_electron.js";
import { fs } from "./chunk_fs.js";
import { allowedModelUrl, gateOff } from "./chunk_LOOPBACK.js";
const MAX_MODEL_URLS = 4;
const MAX_CORRECT_URLS = 3;
export function parseAsrLocal(_0x2dac37) {
  const _0x2bf56f =
    _0x2dac37 && typeof _0x2dac37 === "object" ? _0x2dac37.asrLocal : undefined;
  if (!_0x2bf56f || typeof _0x2bf56f !== "object") {
    return gateOff();
  }
  const _0x484483 = _0x2bf56f;
  const _0x28715c = Array.isArray(_0x484483.model?.urls)
    ? _0x484483.model.urls.filter(allowedModelUrl).slice(0, MAX_MODEL_URLS)
    : [];
  const _0x1e7039 =
    _0x484483.correct && typeof _0x484483.correct === "object"
      ? _0x484483.correct
      : null;
  const _0x326b67 = _0x1e7039
    ? [
        _0x1e7039.url,
        ...(Array.isArray(_0x1e7039.urls) ? _0x1e7039.urls : []),
      ].filter(allowedModelUrl)
    : [];
  return {
    mode: _0x484483.mode === "fallback" ? "fallback" : "off",
    modelUrls: _0x28715c,
    correctUrls: [...new Set(_0x326b67)].slice(0, MAX_CORRECT_URLS),
  };
}
export function migrateOfferFile(_0x31f8f2, _0xb3b350) {
  if (path.resolve(_0x31f8f2) === path.resolve(_0xb3b350)) {
    return;
  }
  try {
    if (!fs.existsSync(_0x31f8f2)) {
      return;
    }
    if (!fs.existsSync(_0xb3b350)) {
      const _0x40b192 = JSON.parse(fs.readFileSync(_0x31f8f2, "utf8"));
      if (
        _0x40b192?.v === 1 &&
        (_0x40b192.offered === true || Array.isArray(_0x40b192.modelUrls))
      ) {
        const _0x2e008e = parseAsrLocal({
          asrLocal: {
            model: {
              urls: _0x40b192.modelUrls,
            },
          },
        }).modelUrls;
        fs.mkdirSync(path.dirname(_0xb3b350), {
          recursive: true,
        });
        fs.writeFileSync(
          _0xb3b350 + ".tmp",
          JSON.stringify({
            v: 1,
            offered: _0x40b192.offered === true,
            ...(_0x2e008e.length
              ? {
                  modelUrls: _0x2e008e,
                }
              : {}),
          }),
        );
        fs.renameSync(_0xb3b350 + ".tmp", _0xb3b350);
      }
    }
  } catch {}
  try {
    fs.rmSync(_0x31f8f2, {
      force: true,
    });
  } catch {}
}
