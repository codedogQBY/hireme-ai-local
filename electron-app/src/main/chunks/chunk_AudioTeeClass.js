let AudioTeeClass = null;
export const loadAudioTee = async () => {
  if (AudioTeeClass) {
    return AudioTeeClass;
  }
  try {
    const _0xbc84da = await import("audiotee");
    AudioTeeClass = _0xbc84da.AudioTee;
    console.log("[AudioCapture] audiotee loaded successfully");
    return AudioTeeClass;
  } catch (_0x54e654) {
    console.warn("[AudioCapture] audiotee not available:", _0x54e654.message);
    return null;
  }
};
