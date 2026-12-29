export const xu =
  "text-gray-500 hover:text-white transition-colors p-0.5 -ml-1";
export const vu =
  "bg-white/5 border border-white/10 text-gray-300 text-xs font-medium rounded-lg hover:bg-white/10 transition-all";
export const yu =
  "bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-semibold rounded-lg hover:opacity-90 disabled:opacity-30 transition-all";
export const bu = {
  success: "text-green-400",
  warning: "text-yellow-400",
  danger: "text-red-400",
};
export const wu = {
  success: "bg-green-500",
  warning: "bg-yellow-500",
  danger: "bg-red-500",
};
export const ku = Symbol("ipc-timeout");
export function ju(e, t) {
  return new Promise((n, s) => {
    const r = setTimeout(() => n(ku), t);
    e.then(
      (e) => {
        clearTimeout(r);
        n(e);
      },
      (e) => {
        clearTimeout(r);
        s(e);
      },
    );
  });
}
