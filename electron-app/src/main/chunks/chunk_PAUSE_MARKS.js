export const PAUSE_MARKS = ["【回答已暂停】", "[Answers paused]"];
const PAUSE_SLOT = {
  zh: "（或 1 次额度）",
  en: " (or 1 plan session)",
};
const PAUSE_TEMPLATES = {
  zh: [
    PAUSE_MARKS[0] +
      "本场第 {n} 个 30 分钟需要 {cost} 积分{slot}，余额不足。充值后下一个问题自动恢复，不用重新开始。",
    PAUSE_MARKS[0] +
      "超过 35 分钟没用，接下来的回答算新的一场，需要 {cost} 积分{slot}，余额不足。充值后下一个问题自动恢复。",
  ],
  en: [
    PAUSE_MARKS[1] +
      " This session's 30-minute block {n} needs {cost} credits{slot}; your balance is too low. Top up and the next question is answered; no need to restart.",
    PAUSE_MARKS[1] +
      " After 35 minutes without use, the next answer starts a new session, which needs {cost} credits{slot}; your balance is too low. Top up and the next question is answered.",
  ],
};
function partsOf(_0x4b86b0, _0x281159) {
  return _0x4b86b0
    .split(/(\{(?:n|cost|slot)\})/)
    .filter((_0x51c443) => _0x51c443 !== "")
    .map((_0x68bcf8) => {
      if (_0x68bcf8 === "{n}" || _0x68bcf8 === "{cost}") {
        return {
          num: true,
        };
      }
      if (_0x68bcf8 === "{slot}") {
        return {
          opt: PAUSE_SLOT[_0x281159],
        };
      }
      return {
        lit: _0x68bcf8,
      };
    });
}
const PAUSE_FORMS = (() => {
  const _0x29987b = PAUSE_TEMPLATES.zh.map((_0x44adbf) =>
    partsOf(_0x44adbf, "zh"),
  );
  const _0x34094e = PAUSE_TEMPLATES.en.map((_0x244b40) =>
    partsOf(_0x244b40, "en"),
  );
  return [
    ..._0x29987b,
    ..._0x34094e,
    ..._0x29987b.flatMap((_0x44b615) =>
      _0x34094e.map((_0x35515b) => [
        ..._0x44b615,
        {
          lit: "\n",
        },
        ..._0x35515b,
      ]),
    ),
  ];
})();
const isDigit = (_0x29f044) => _0x29f044 >= "0" && _0x29f044 <= "9";
function matchForm(_0x54b1e2, _0x524412, _0x8e06ae, _0x4c4743) {
  if (_0x4c4743 === _0x8e06ae.length) {
    if (_0x524412 === _0x54b1e2.length) {
      return "whole";
    } else {
      return "none";
    }
  }
  if (_0x524412 === _0x54b1e2.length) {
    return "prefix";
  }
  const _0x5e608f = _0x8e06ae[_0x4c4743];
  if ("lit" in _0x5e608f || "opt" in _0x5e608f) {
    const _0x3064fa = "lit" in _0x5e608f ? _0x5e608f.lit : _0x5e608f.opt;
    const _0x319fe5 = _0x54b1e2.slice(_0x524412, _0x524412 + _0x3064fa.length);
    let _0x5c4536 = "none";
    if (_0x319fe5 === _0x3064fa) {
      _0x5c4536 = matchForm(
        _0x54b1e2,
        _0x524412 + _0x3064fa.length,
        _0x8e06ae,
        _0x4c4743 + 1,
      );
    } else if (
      _0x524412 + _0x319fe5.length === _0x54b1e2.length &&
      _0x3064fa.startsWith(_0x319fe5)
    ) {
      _0x5c4536 = "prefix";
    }
    if ("lit" in _0x5e608f || _0x5c4536 === "whole") {
      return _0x5c4536;
    }
    const _0x5b7c01 = matchForm(_0x54b1e2, _0x524412, _0x8e06ae, _0x4c4743 + 1);
    if (_0x5b7c01 === "whole") {
      return "whole";
    } else if (_0x5c4536 === "prefix" || _0x5b7c01 === "prefix") {
      return "prefix";
    } else {
      return "none";
    }
  }
  let _0x30c48f = _0x524412;
  while (_0x30c48f < _0x54b1e2.length && isDigit(_0x54b1e2[_0x30c48f])) {
    _0x30c48f++;
  }
  if (_0x30c48f === _0x524412) {
    return "none";
  }
  if (_0x30c48f === _0x54b1e2.length) {
    return "prefix";
  }
  return matchForm(_0x54b1e2, _0x30c48f, _0x8e06ae, _0x4c4743 + 1);
}
function pauseMatch(_0x377bb1) {
  let _0x5a9915 = "none";
  for (const _0x39cb9f of PAUSE_FORMS) {
    const _0x14f521 = matchForm(_0x377bb1, 0, _0x39cb9f, 0);
    if (_0x14f521 === "whole") {
      return "whole";
    }
    if (_0x14f521 === "prefix") {
      _0x5a9915 = "prefix";
    }
  }
  return _0x5a9915;
}
export function isPauseText(_0x48df3b) {
  return (
    typeof _0x48df3b === "string" && pauseMatch(_0x48df3b.trim()) === "whole"
  );
}
export function pauseTextOfError(_0x1961f9) {
  const _0xc402b2 = _0x1961f9;
  const _0x56fcbc = [
    _0xc402b2?.error?.message,
    _0xc402b2?.error?.error?.message,
    typeof _0xc402b2?.message === "string"
      ? _0xc402b2.message.replace(/^\d{3}\s+/, "")
      : undefined,
  ];
  for (const _0x16d794 of _0x56fcbc) {
    if (isPauseText(_0x16d794)) {
      return String(_0x16d794).trim();
    }
  }
  return null;
}
function pauseMarkVerdict(_0x18aeee) {
  const _0x109d2e = _0x18aeee.trimStart();
  if (!_0x109d2e) {
    return "undecided";
  }
  if (pauseMatch(_0x109d2e) !== "none") {
    return "undecided";
  }
  if (pauseMatch(_0x109d2e.trimEnd()) === "whole") {
    return "undecided";
  } else {
    return "answer";
  }
}
export class PauseMarkGate {
  constructor(_0x16a076 = true) {
    this.enabled = _0x16a076;
  }
  held = "";
  all = "";
  v = "undecided";
  get verdict() {
    if (this.isPause) {
      return "pause";
    } else {
      return this.v;
    }
  }
  get isPause() {
    return this.enabled && this.v === "undecided" && isPauseText(this.all);
  }
  get text() {
    return this.all;
  }
  push(_0xd8b683) {
    if (!_0xd8b683) {
      return "";
    }
    this.all += _0xd8b683;
    if (!this.enabled) {
      this.v = "answer";
      return _0xd8b683;
    }
    if (this.v === "answer") {
      return _0xd8b683;
    }
    this.held += _0xd8b683;
    this.v = pauseMarkVerdict(this.held);
    if (this.v !== "answer") {
      return "";
    }
    const _0x386f3e = this.held;
    this.held = "";
    return _0x386f3e;
  }
  end() {
    if (this.v !== "undecided" || this.isPause) {
      return "";
    }
    const _0x3479fe = this.held;
    this.held = "";
    if (_0x3479fe) {
      this.v = "answer";
    }
    return _0x3479fe;
  }
}
export class QuestionDetector {
  buffer = "";
  lines = [];
  feed(_0x44f937, _0x1ef610, _0x29d7c4 = 0) {
    if (!_0x44f937.trim()) {
      return null;
    }
    if (_0x1ef610) {
      this.buffer += (this.buffer ? " " : "") + _0x44f937.trim();
      if (_0x29d7c4) {
        this.lines.push(_0x29d7c4);
      }
    }
    return null;
  }
  checkUtteranceEnd() {
    return this.takeTurn()?.text ?? null;
  }
  takeTurn() {
    const _0x7dbde6 = this.buffer.trim();
    const _0x528ace = this.lines;
    this.buffer = "";
    this.lines = [];
    if (!_0x7dbde6) {
      return null;
    }
    return {
      text: _0x7dbde6,
      lines: _0x528ace,
    };
  }
  peekBuffer() {
    const _0x806d94 = this.buffer.trim();
    return _0x806d94 || null;
  }
  reset() {
    this.buffer = "";
    this.lines = [];
  }
}
export class ProblemManager {
  problems = [];
  currentProblemId = null;
  openai = null;
  setOpenAI(_0x3f08cb) {
    this.openai = _0x3f08cb;
  }
  getCurrentProblemId() {
    return this.currentProblemId;
  }
  getProblems() {
    return this.problems.map((_0x496017) => ({
      id: _0x496017.id,
      title: _0x496017.title,
      solutionCount: _0x496017.solutions.length,
      createdAt: _0x496017.createdAt,
      updatedAt: _0x496017.updatedAt,
    }));
  }
  getProblem(_0x29f665) {
    return this.problems.find((_0x289d82) => _0x289d82.id === _0x29f665);
  }
  getCurrentProblem() {
    if (this.currentProblemId) {
      return this.getProblem(this.currentProblemId);
    } else {
      return undefined;
    }
  }
  async *handleScreenshot(
    _0x300ade,
    _0x10b075,
    _0x18bd87,
    _0x2f8311 = "new",
    _0x5a99fa,
  ) {
    if (!this.openai) {
      throw new Error("OpenAI not initialized");
    }
    const _0x124c64 = this.getCurrentProblem();
    if (
      _0x2f8311 === "followup" &&
      _0x124c64 &&
      _0x124c64.solutions.length > 0
    ) {
      console.log(
        "[ProblemManager] User chose FOLLOW-UP for: " + _0x124c64.title,
      );
      yield* this.handleFollowUp(_0x124c64, _0x300ade, _0x5a99fa);
    } else if (_0x2f8311 === "debug") {
      console.log("[ProblemManager] User chose DEBUG mode");
      yield* this.handleNewProblem(
        _0x300ade,
        _0x10b075,
        _0x18bd87,
        "debug",
        _0x5a99fa,
      );
    } else {
      console.log("[ProblemManager] User chose NEW problem");
      yield* this.handleNewProblem(
        _0x300ade,
        _0x10b075,
        _0x18bd87,
        "solve",
        _0x5a99fa,
      );
    }
  }
  async *handleFollowUp(_0x1150a0, _0x3b35f6, _0xca3e8) {
    if (!this.openai) {
      return;
    }
    const _0xd7c061 = _0x3b35f6
      ? _0x1150a0.screenshots.push(_0x3b35f6) - 1
      : -1;
    const _0x46c48b = _0x1150a0.updatedAt;
    _0x1150a0.updatedAt = Date.now();
    yield {
      type: "status",
      data: `追问 #${_0x1150a0.solutions.length + 1}：` + _0x1150a0.title,
    };
    const _0x1dab28 = this.openai.generateFollowUpSolution(
      _0x3b35f6,
      _0x1150a0.context,
      _0x1150a0.title,
      _0xca3e8,
    );
    const _0x42f17a = new PauseMarkGate(this.ourRoute());
    let _0xb97a45 = "";
    let _0xcb0d44 = null;
    try {
      for await (const _0x3fce14 of _0x1dab28) {
        const _0x3df3f6 = _0x42f17a.push(_0x3fce14);
        if (!_0x3df3f6) {
          continue;
        }
        _0xb97a45 += _0x3df3f6;
        yield {
          type: "chunk",
          data: _0x3df3f6,
        };
      }
    } catch (_0x190a05) {
      _0xcb0d44 = this.pauseLineOf(_0x42f17a, _0x190a05);
      if (_0xcb0d44 === null) {
        throw _0x190a05;
      }
    }
    if (_0xcb0d44 === null && _0x42f17a.isPause) {
      _0xcb0d44 = _0x42f17a.text;
    }
    if (_0xcb0d44 !== null) {
      if (_0xd7c061 >= 0 && _0x1150a0.screenshots[_0xd7c061] === _0x3b35f6) {
        _0x1150a0.screenshots.splice(_0xd7c061, 1);
      }
      _0x1150a0.updatedAt = _0x46c48b;
      yield {
        type: "pause",
        data: _0xcb0d44,
      };
      return;
    }
    const _0x5482b1 = _0x42f17a.end();
    if (_0x5482b1) {
      _0xb97a45 += _0x5482b1;
      yield {
        type: "chunk",
        data: _0x5482b1,
      };
    }
    _0x1150a0.solutions.push(_0xb97a45);
    const _0x37a0f9 = _0xca3e8
      ? "[追问 #" +
        _0x1150a0.solutions.length +
        '] 面试官口头追问："' +
        _0xca3e8 +
        '"（见最新截图）'
      : "[追问 #" +
        _0x1150a0.solutions.length +
        '] 面试官基于 "' +
        _0x1150a0.title +
        '" 提出了新要求（见最新截图）';
    _0x1150a0.context.push(
      {
        role: "user",
        content: _0x37a0f9,
      },
      {
        role: "assistant",
        content: _0xb97a45,
      },
    );
    while (_0x1150a0.context.length > 12) {
      _0x1150a0.context.shift();
    }
  }
  async *handleNewProblem(
    _0x25fece,
    _0x2eebe0,
    _0x1ab311,
    _0x3a4086 = "solve",
    _0x134253,
  ) {
    if (!this.openai) {
      return;
    }
    const _0x55d1db = "prob_" + Date.now();
    const _0x1bbb10 = {
      id: _0x55d1db,
      title: "识别中...",
      screenshots: [_0x25fece],
      solutions: [],
      context: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const _0x2666ac = this.currentProblemId;
    this.problems.push(_0x1bbb10);
    this.currentProblemId = _0x55d1db;
    yield {
      type: "status",
      data: _0x3a4086 === "debug" ? "分析代码中..." : "识别新题目...",
    };
    const _0xf3ed37 = this.openai.generateScreenSuggestion(
      _0x25fece,
      {
        resumeText: _0x2eebe0,
        jdContext: _0x1ab311,
      },
      undefined,
      _0x3a4086,
      _0x134253,
    );
    const _0x49f813 = new PauseMarkGate(this.ourRoute());
    let _0x339aea = "";
    let _0x3cfb20 = null;
    try {
      for await (const _0x2ccf60 of _0xf3ed37) {
        const _0x3e6817 = _0x49f813.push(_0x2ccf60);
        if (!_0x3e6817) {
          continue;
        }
        _0x339aea += _0x3e6817;
        yield {
          type: "chunk",
          data: _0x3e6817,
        };
        if (_0x1bbb10.title === "识别中..." && _0x339aea.length > 50) {
          const _0x19e3b0 = this.extractTitle(_0x339aea);
          if (_0x19e3b0) {
            _0x1bbb10.title = _0x19e3b0;
            yield {
              type: "title",
              data: _0x19e3b0,
            };
          }
        }
      }
    } catch (_0x2aa1d4) {
      _0x3cfb20 = this.pauseLineOf(_0x49f813, _0x2aa1d4);
      if (_0x3cfb20 === null) {
        throw _0x2aa1d4;
      }
    }
    if (_0x3cfb20 === null && _0x49f813.isPause) {
      _0x3cfb20 = _0x49f813.text;
    }
    if (_0x3cfb20 !== null) {
      const _0x5af6e2 = this.problems.indexOf(_0x1bbb10);
      if (_0x5af6e2 >= 0) {
        this.problems.splice(_0x5af6e2, 1);
      }
      if (this.currentProblemId === _0x55d1db) {
        this.currentProblemId = _0x2666ac;
      }
      yield {
        type: "pause",
        data: _0x3cfb20,
      };
      return;
    }
    const _0x4fb9b3 = _0x49f813.end();
    if (_0x4fb9b3) {
      _0x339aea += _0x4fb9b3;
      yield {
        type: "chunk",
        data: _0x4fb9b3,
      };
    }
    if (_0x1bbb10.title === "识别中...") {
      _0x1bbb10.title =
        this.extractTitle(_0x339aea) || "Problem " + this.problems.length;
      yield {
        type: "title",
        data: _0x1bbb10.title,
      };
    }
    _0x1bbb10.solutions.push(_0x339aea);
    _0x1bbb10.context.push(
      {
        role: "user",
        content:
          _0x3a4086 === "debug"
            ? "代码：" + _0x1bbb10.title + "。请找出 bug 并修复。"
            : "题目：" + _0x1bbb10.title + "。请完整解答。",
      },
      {
        role: "assistant",
        content: _0x339aea,
      },
    );
    _0x1bbb10.updatedAt = Date.now();
  }
  pauseLineOf(_0x1c9d03, _0x221067) {
    if (_0x1c9d03.isPause) {
      return _0x1c9d03.text;
    } else if (this.ourRoute()) {
      return pauseTextOfError(_0x221067);
    } else {
      return null;
    }
  }
  ourRoute() {
    return this.openai?.isCustomApi?.() !== true;
  }
  extractTitle(_0x1417df) {
    const _0x3363be = [
      /(?:题目|Problem|Question)[：:\s]*(.+)/i,
      /(?:Two Sum|Three Sum|LRU|Binary|Tree|Array|String|Graph|DP|Stack|Queue|Hash|Sort|Search|Linked|Matrix|Merge|Reverse|Valid|Maximum|Minimum|Find|Count|Remove|Add|Delete|Insert|Implement|Design).{0,30}/i,
      /^(?:\*\*)?(?:\[.+?\]\s*)?(.{5,30}?)(?:\*\*)?$/m,
    ];
    for (const _0xc08ec of _0x3363be) {
      const _0x425198 = _0x1417df.match(_0xc08ec);
      if (_0x425198) {
        const _0xfeb02 = (_0x425198[1] || _0x425198[0])
          .trim()
          .replace(/\*\*/g, "")
          .substring(0, 40);
        if (_0xfeb02.length >= 3) {
          return _0xfeb02;
        }
      }
    }
    const _0x5d4efb = _0x1417df
      .split("\n")
      .find((_0x1c4161) => _0x1c4161.trim().length > 3);
    if (_0x5d4efb) {
      return _0x5d4efb
        .trim()
        .replace(/^[\*#\-\s]+/, "")
        .substring(0, 30);
    }
    return null;
  }
  switchToProblem(_0x557f9a) {
    const _0x453812 = this.getProblem(_0x557f9a);
    if (_0x453812) {
      this.currentProblemId = _0x557f9a;
    }
    return _0x453812;
  }
  reset() {
    this.problems = [];
    this.currentProblemId = null;
  }
}
export let sseClients = new Set();
