export const $i = [
  {
    count: 5,
    key: "quick",
  },
  {
    count: 8,
    key: "standard",
  },
  {
    count: 12,
    key: "deep",
  },
];
const Ui =
  "\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Hangul}";
const qi = `(?:(?![${Ui}])[\\p{L}\\p{N}])`;
const Bi = new RegExp(`[${Ui}]|${qi}+(?:'${qi}+)*`, "gu");
export function Wi(e) {
  return (
    String(e ?? "")
      .toLowerCase()
      .replace(/[‘’`]/g, "'")
      .match(Bi) ?? []
  );
}
