export const UNFINISHED_END = "，,、：:；;…—-";
export const SENTENCE_END = [".", "。", "!", "！"];
export const CLAUSE_MARKS = ",;:";
export const WHAT_ABOUT = "呢";
export const lastChar = (_0x2ad583) => _0x2ad583.normalize("NFKC").slice(-1);
export const endsAsking = (_0xb0d89e) => lastChar(_0xb0d89e) === "?";
