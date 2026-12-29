export const Di = {
  zh: {
    slow: 150,
    fast: 260,
  },
  en: {
    slow: 120,
    fast: 180,
  },
};
export function Ri(e, t) {
  const n = t === "en" ? Di.en : Di.zh;
  if (e < n.slow) {
    return "slow";
  }
  if (e > n.fast) {
    return "fast";
  }
  return "ok";
}
