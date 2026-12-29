const MIN_ANSWER_UNITS = 8;
export const FILLER_BY_FIRST = new Map();
export const FILLER_SEPARATOR = /[\s'-]/;
export const SPEECH_FOLLOWUP = {
  DEBOUNCE_MS: 2000,
  MIN_NEW_CHARS: MIN_ANSWER_UNITS,
  MIN_GAP_MS: 8000,
  PENDING_MAX_CHARS: 4000,
  BACKOFF_FIRST_MS: 5000,
  BACKOFF_MAX_MS: 60000,
  RETRY_AFTER_MAX_MS: 300000,
};
const SOLVER_LANGUAGES = [
  {
    id: "python",
    label: "Python",
    prompt: "Python",
  },
  {
    id: "javascript",
    label: "JavaScript",
    prompt:
      "JavaScript (plain ES2020+ JavaScript only — NO TypeScript, no type annotations)",
  },
  {
    id: "typescript",
    label: "TypeScript",
    prompt: "TypeScript (use proper type annotations and interfaces)",
  },
  {
    id: "java",
    label: "Java",
    prompt: "Java",
  },
  {
    id: "cpp",
    label: "C/C++",
    prompt: "C/C++",
  },
  {
    id: "go",
    label: "Go",
    prompt: "Go",
  },
  {
    id: "rust",
    label: "Rust",
    prompt: "Rust",
  },
  {
    id: "csharp",
    label: "C#",
    prompt: "C#",
  },
  {
    id: "swift",
    label: "Swift",
    prompt: "Swift",
  },
  {
    id: "r",
    label: "R",
    prompt: "R",
  },
  {
    id: "shell",
    label: "Shell",
    prompt: "Shell / Bash",
  },
  {
    id: "sql",
    label: "SQL",
    prompt: "SQL",
  },
];
const BY_ID = new Map(
  SOLVER_LANGUAGES.map((_0x3a563e) => [_0x3a563e.id, _0x3a563e]),
);
export function solverLanguagePrompt(_0x1fd8d2) {
  return BY_ID.get(_0x1fd8d2)?.prompt ?? _0x1fd8d2;
}
