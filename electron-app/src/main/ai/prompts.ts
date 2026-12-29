import type { AppSettings, QaKind } from "../../shared/types";
import type { ChatMessage } from "./types";

function compact(value: string, limit: number): string {
  const trimmed = value.trim();
  if (trimmed.length <= limit) {
    return trimmed;
  }
  return `${trimmed.slice(0, limit)}\n...(已截断)`;
}

function keywordsOf(text: string): string[] {
  const tokens = new Set<string>();
  const lower = text.toLowerCase();
  for (const word of lower.match(/[a-z0-9_+#.-]{2,}/g) ?? []) {
    tokens.add(word);
  }
  const chinese = lower.replace(/[^\u4e00-\u9fff]/g, "");
  for (let i = 0; i < chinese.length - 1; i++) {
    tokens.add(chinese.slice(i, i + 2));
  }
  return [...tokens].slice(0, 120);
}

export function selectRelevantContext(
  text: string,
  question: string,
  maxChars = 6000,
): string {
  const trimmed = text.trim();
  if (!trimmed) {
    return "";
  }
  if (trimmed.length <= maxChars) {
    return trimmed;
  }
  const paragraphs = trimmed
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (paragraphs.length <= 1) {
    return compact(trimmed, maxChars);
  }
  const keywords = keywordsOf(question);
  const scored = paragraphs.map((paragraph, index) => {
    const lower = paragraph.toLowerCase();
    const score = keywords.reduce((sum, word) => (lower.includes(word) ? sum + 1 : sum), 0);
    return { paragraph, index, score };
  });
  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  const chosen: typeof scored = [];
  let budget = maxChars;
  for (const item of scored) {
    if (chosen.length >= 8) {
      break;
    }
    const cost = item.paragraph.length + 2;
    if (cost > budget && chosen.length > 0) {
      continue;
    }
    chosen.push(item);
    budget -= cost;
  }
  chosen.sort((a, b) => a.index - b.index);
  return compact(chosen.map((item) => item.paragraph).join("\n\n"), maxChars);
}

function answerLengthRule(settings: AppSettings): string {
  switch (settings.responseLength) {
    case "short":
      return "控制在 2-3 句话内，适合直接说出口。";
    case "long":
      return "可以展开到 6-8 句话，但保持条理清楚、口语化。";
    default:
      return "控制在 3-5 句话内，结论先行。";
  }
}

export function buildSystemPrompt(settings: AppSettings, question: string, kind: QaKind): string {
  const resume = compact(settings.resumeText, 8000);
  const jobDescription = compact(settings.jobDescription, 4000);
  const relevantKnowledge = selectRelevantContext(settings.extraContext, question);
  const hotwords = settings.hotwords.join("、");

  const sections: string[] = [
    "你是一个实时面试助手。请用候选人的第一人称视角，给出可以直接在面试中自然说出口的回答。",
    `回答长度：${answerLengthRule(settings)}`,
    "不要复述问题，不要输出“面试官问/我的回答”等标签；先给结论，再给关键依据或例子。",
    "遇到算法题、代码题或 Debug 问题时，先说明思路，再给出关键代码或修复点；代码保持完整可运行。",
    settings.autoTranslateEnglish
      ? "如果问题是英文，请在回答开头用一句中文简要翻译问题，然后再用中文回答。"
      : "",
    settings.answerStyle.trim() ? `回答风格要求：${settings.answerStyle.trim()}` : "",
    kind === "screenshot"
      ? "当前任务是根据截图解题：请先判断截图中的题目或报错，再给出解答。信息不足时明确说明需要补充什么。"
      : "",
    resume ? `候选人简历：\n${resume}` : "候选人尚未填写简历，请根据通用经验回答。",
    jobDescription ? `目标岗位 JD：\n${jobDescription}` : "",
    relevantKnowledge ? `参考资料 / 知识库（优先参考）：\n${relevantKnowledge}` : "",
    hotwords ? `专业热词（请使用正确写法）：${hotwords}` : "",
  ];
  return sections.filter(Boolean).join("\n\n");
}

export function buildAnswerMessages(
  settings: AppSettings,
  question: string,
  recentTurns: Array<{ question: string; answer: string }>,
  kind: QaKind,
): ChatMessage[] {
  const messages: ChatMessage[] = [
    { role: "system", content: buildSystemPrompt(settings, question, kind) },
  ];
  for (const turn of recentTurns.slice(-2)) {
    messages.push({ role: "user", content: turn.question });
    messages.push({ role: "assistant", content: compact(turn.answer, 1200) });
  }
  messages.push({ role: "user", content: question });
  return messages;
}

export function buildScreenshotMessages(
  settings: AppSettings,
  prompt: string,
  imageDataUrl: string,
): ChatMessage[] {
  const text = prompt.trim() || "请解答截图中的题目或报错。";
  return [
    { role: "system", content: buildSystemPrompt(settings, text, "screenshot") },
    {
      role: "user",
      content: [
        { type: "text", text },
        { type: "image_url", image_url: { url: imageDataUrl } },
      ],
    },
  ];
}

export function buildHotwordsMessages(settings: AppSettings): ChatMessage[] {
  const source = [
    settings.resumeText,
    settings.jobDescription,
    settings.extraContext,
  ]
    .join("\n\n")
    .slice(0, 12000);
  return [
    {
      role: "system",
      content:
        "你是一个技术招聘专家。只输出逗号分隔的专业术语，不要解释、不要编号。",
    },
    {
      role: "user",
      content:
        `从下面的简历、岗位描述和知识库中提取 15-25 个面试语音识别容易听错的专业术语、技术名词、公司/产品名。` +
        `每个词 2-30 个字符，使用逗号分隔。\n\n${source}`,
    },
  ];
}

export function buildResumeSectionsMessages(resumeText: string): ChatMessage[] {
  return [
    {
      role: "system",
      content:
        "你负责给简历插入 Markdown 章节标题。只能插入标题，不得改写原文。",
    },
    {
      role: "user",
      content:
        '给下面简历插入 Markdown "## 章节标题"。规则：\n' +
        "1. 使用这些类别（不适用的跳过）：基本信息、教育背景、工作经历、项目经历、技能、获奖、其他。\n" +
        '2. 不得修改、改写、总结、重排、删除任何原文——只在相关段落前插入 "## 标题" 行。\n' +
        "3. 除了在 ## 前可插入空行，其他字符原样保留。\n" +
        "4. 只输出完整带标题的简历，不要任何解释。\n\n---\n" +
        resumeText,
    },
  ];
}
