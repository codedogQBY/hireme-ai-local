export let wd = null;
export const kd = {
  get: (e, t) => {
    if (wd && wd.language === e && t - wd.at >= 0 && t - wd.at < 1800000) {
      return wd;
    }
    return null;
  },
  set(e) {
    wd = e;
  },
  clear() {
    wd = null;
  },
};
export const jd = [523.25, 659.25, 783.99];
export const Sd = 0.18;
