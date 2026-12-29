import { desktopCapturer, screen, systemPreferences } from "electron";

export async function capturePrimaryDisplay(): Promise<string> {
  if (process.platform === "darwin") {
    const status = systemPreferences.getMediaAccessStatus("screen");
    if (status === "denied") {
      throw new Error(
        "未获得屏幕录制权限，请到「系统设置 → 隐私与安全性 → 录屏与系统录音」中授权后重试",
      );
    }
  }
  const display = screen.getPrimaryDisplay();
  const physicalWidth = display.size.width * display.scaleFactor;
  const scale = Math.min(1, 1920 / physicalWidth);
  const thumbnailSize = {
    width: Math.max(1, Math.round(display.size.width * scale)),
    height: Math.max(1, Math.round(display.size.height * scale)),
  };
  const sources = await desktopCapturer.getSources({
    types: ["screen"],
    thumbnailSize,
    fetchWindowIcons: false,
  });
  const source =
    sources.find((item) => item.display_id === String(display.id)) ?? sources[0];
  if (!source || source.thumbnail.isEmpty()) {
    throw new Error("未能获取屏幕截图，请检查屏幕录制权限");
  }
  const jpeg = source.thumbnail.toJPEG(85);
  return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
}
