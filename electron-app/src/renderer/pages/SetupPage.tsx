import React, { useMemo, useState } from "react";
import {
  Camera,
  CheckCircle2,
  CircleAlert,
  FileText,
  Loader2,
  Mic,
  Monitor,
  Play,
  Settings,
  Sparkles,
  Square,
} from "lucide-react";
import type {
  AppSettings,
  DeepPartial,
  PublicState,
  SessionMode,
  ToastMessage,
} from "../../shared/types";
import type { TabId } from "../types";
import { formatDuration } from "../utils";
import { Badge, PageHeader, SectionCard, Toggle } from "../components/ui";

interface SetupPageProps {
  state: PublicState;
  saveSettings: (patch: DeepPartial<AppSettings>) => void;
  pushToast: (type: ToastMessage["type"], message: string) => void;
  onNavigate: (tab: TabId) => void;
}

function apiConfigured(settings: AppSettings): boolean {
  const api = settings.customApi;
  return Boolean(
    api.enabled && api.baseUrl.trim() && api.apiKey.trim() && api.model.trim(),
  );
}

function asrSummary(state: PublicState): { text: string; tone: "success" | "warning" | "danger" } {
  switch (state.asr.status) {
    case "ready":
      return { text: "模型已就绪", tone: "success" };
    case "listening":
      return { text: "正在聆听", tone: "success" };
    case "loading":
      return { text: "模型加载中", tone: "warning" };
    case "downloading":
      return {
        text: `下载中 ${state.asr.progress ?? 0}%`,
        tone: "warning",
      };
    case "error":
      return { text: "识别异常", tone: "danger" };
    default:
      return { text: "模型未下载", tone: "warning" };
  }
}

export function SetupPage({
  state,
  saveSettings,
  pushToast,
  onNavigate,
}: SetupPageProps) {
  const { settings, activeSession } = state;
  const [mode, setMode] = useState<SessionMode>("copilot");
  const [starting, setStarting] = useState(false);
  const [stopping, setStopping] = useState(false);
  const configured = apiConfigured(settings);
  const asr = useMemo(() => asrSummary(state), [state]);
  const effectiveMode = activeSession?.mode ?? mode;

  const handleStart = async () => {
    setStarting(true);
    try {
      const result = await window.hireme.startSession(mode);
      if (!result.ok) {
        pushToast("error", result.error ?? "启动失败");
      } else {
        pushToast(
          "success",
          mode === "copilot"
            ? "面试已开始，正在本地聆听并生成回答"
            : "截图解题已开始，按截图快捷键即可解题",
        );
      }
    } catch (error) {
      pushToast("error", error instanceof Error ? error.message : String(error));
    } finally {
      setStarting(false);
    }
  };

  const handleStop = async () => {
    setStopping(true);
    try {
      await window.hireme.stopSession();
      pushToast("info", "面试已结束，本次记录已保存");
    } finally {
      setStopping(false);
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="面试 Copilot"
        subtitle="免账号本地运行；AI 只连接你配置的 OpenAI 兼容接口，音频识别在本机完成。"
        actions={
          activeSession ? (
            <>
              <button
                className="btn btn-secondary"
                onClick={() => void window.hireme.showOverlay()}
              >
                <Monitor size={16} /> 显示浮窗
              </button>
              <button
                className="btn btn-danger"
                disabled={stopping}
                onClick={() => void handleStop()}
              >
                {stopping ? <Loader2 size={16} className="spin" /> : <Square size={16} />}
                结束面试
              </button>
            </>
          ) : (
            <button
              className="btn btn-primary"
              disabled={starting}
              onClick={() => void handleStart()}
            >
              {starting ? (
                <Loader2 size={16} className="spin" />
              ) : (
                <Play size={16} />
              )}
              开始面试
            </button>
          )
        }
      />

      <section className="hero-card">
        <div className="hero-copy">
          <div className="hero-kicker">
            <Sparkles size={15} /> 本地模式 · 无需登录
          </div>
          <h2>
            {activeSession
              ? activeSession.mode === "copilot"
                ? "面试进行中，浮窗正在聆听"
                : "截图解题模式进行中"
              : "准备好资料，直接开始一场面试"}
          </h2>
          <p>
            {activeSession
              ? activeSession.mode === "copilot"
                ? "如果音频权限或模型有问题，可以点「显示浮窗」查看状态，也可以直接在浮窗里手动输入问题。"
                : "按截图快捷键或打开浮窗后点击「截图解题」，AI 会读取当前屏幕上的题目或报错。"
              : "简历、岗位 JD、知识库都保存在本机。答题时只调用你自己的模型接口，不会回退到任何官方云端。"}
          </p>
        </div>
        <div className="status-grid">
          <div className="status-item">
            <span className="status-label">自定义 AI</span>
            <span className={`status-value ${configured ? "ok" : "warn"}`}>
              {configured ? (
                <>
                  <CheckCircle2 size={16} /> 已配置
                </>
              ) : (
                <>
                  <CircleAlert size={16} /> 未配置
                </>
              )}
            </span>
            <span className="status-meta">
              {configured ? settings.customApi.model : "请先到设置页填写 API"}
            </span>
          </div>
          <div className="status-item">
            <span className="status-label">本地语音识别</span>
            <span className={`status-value ${asr.tone === "success" ? "ok" : asr.tone === "danger" ? "danger" : "warn"}`}>
              {state.asr.status === "listening" && (
                <span className="pulse-dot" aria-hidden="true" />
              )}
              {asr.text}
            </span>
            <span className="status-meta">16 kHz · 本机推理</span>
          </div>
          <div className="status-item">
            <span className="status-label">当前会话</span>
            <span className={`status-value ${activeSession ? "ok" : ""}`}>
              {activeSession ? (
                <>
                  <span className="pulse-dot" aria-hidden="true" />
                  {activeSession.mode === "copilot" ? "Copilot" : "截图解题"}
                </>
              ) : (
                "未开始"
              )}
            </span>
            <span className="status-meta">
              {activeSession
                ? `已进行 ${formatDuration(activeSession.startedAt)}`
                : "开始后自动弹出浮窗"}
            </span>
          </div>
          <div className="status-item">
            <span className="status-label">本次回答</span>
            <span className={`status-value ${activeSession && activeSession.entries.length > 0 ? "ok" : ""}`}>
              {activeSession ? `${activeSession.entries.length} 条` : "—"}
            </span>
            <span className="status-meta">结束面试后自动保存到历史</span>
          </div>
        </div>
      </section>

      {activeSession && (
        <SectionCard
          title="本次面试记录"
          description={
            activeSession.mode === "copilot"
              ? "面试官说完一句话后，本地识别会自动触发回答；也可以随时在浮窗中手动提问。"
              : "每次截图解题后，问题和答案会出现在这里。"
          }
          actions={<Badge tone="accent">共 {activeSession.entries.length} 条</Badge>}
        >
          {activeSession.entries.length === 0 ? (
            <div className="empty-inline">
              {activeSession.mode === "copilot"
                ? "正在等待面试官提问… 如果一直没有内容，请检查系统音频权限或切换为麦克风。"
                : "点击浮窗里的「截图解题」，或按截图快捷键开始解题。"}
            </div>
          ) : (
            <div className="session-feed">
              {[...activeSession.entries].reverse().slice(0, 6).map((entry) => (
                <article key={entry.id} className="feed-item">
                  <div className="feed-question">
                    <Badge tone="neutral">
                      {entry.kind === "screenshot"
                        ? "截图"
                        : entry.kind === "manual"
                          ? "手动"
                          : "面试官"}
                    </Badge>
                    <span>{entry.question}</span>
                  </div>
                  <div className="feed-answer">{entry.answer}</div>
                </article>
              ))}
            </div>
          )}
        </SectionCard>
      )}

      <div className="copilot-columns">
        <div className="copilot-main">
          <SectionCard
            title="简历与岗位资料"
            description="这些内容会随问题发送给您自己的模型；留空也能使用，但回答会更通用。"
            actions={
              <button
                className="btn btn-ghost"
                onClick={() => onNavigate("resume")}
              >
                <FileText size={15} /> 打开简历编辑器
              </button>
            }
          >
            <div className="form-grid">
              <label className="field field-span-2">
                <span className="field-label">
                  简历内容
                  <em>{settings.resumeText.length} 字</em>
                </span>
                <textarea
                  rows={5}
                  value={settings.resumeText}
                  placeholder="粘贴简历全文，或在「简历」页导入 PDF / DOCX / TXT…"
                  onChange={(event) =>
                    saveSettings({ resumeText: event.target.value })
                  }
                />
              </label>
              <label className="field">
                <span className="field-label">
                  目标岗位 JD
                  <em>{settings.jobDescription.length} 字</em>
                </span>
                <textarea
                  rows={4}
                  value={settings.jobDescription}
                  placeholder="粘贴岗位职责与要求，AI 会贴合岗位回答…"
                  onChange={(event) =>
                    saveSettings({ jobDescription: event.target.value })
                  }
                />
              </label>
              <label className="field">
                <span className="field-label">
                  知识库 / 补充资料
                  <em>{settings.extraContext.length} 字</em>
                </span>
                <textarea
                  rows={4}
                  value={settings.extraContext}
                  placeholder="项目细节、准备好的话术、技术笔记… 问题较长时会自动挑选最相关的段落"
                  onChange={(event) =>
                    saveSettings({ extraContext: event.target.value })
                  }
                />
              </label>
            </div>
          </SectionCard>

          <SectionCard
            title="回答风格"
            description="告诉 AI 怎么回答，而不是回答什么；具体项目经历请放在知识库里。"
          >
            <textarea
              rows={3}
              value={settings.answerStyle}
              placeholder="例如：用口语化中文，先给结论，控制在 3 句话内，不要编造没有的经历…"
              onChange={(event) =>
                saveSettings({ answerStyle: event.target.value })
              }
            />
          </SectionCard>
        </div>

        <aside className="copilot-side">
          <SectionCard title="本次会话设置">
            <div className="side-block">
              <span className="field-label">运行模式</span>
              <div className="segmented">
                <button
                  type="button"
                  className={effectiveMode === "copilot" ? "active" : ""}
                  disabled={Boolean(activeSession)}
                  onClick={() => setMode("copilot")}
                >
                  <Mic size={14} /> 面试 Copilot
                </button>
                <button
                  type="button"
                  className={effectiveMode === "solver" ? "active" : ""}
                  disabled={Boolean(activeSession)}
                  onClick={() => setMode("solver")}
                >
                  <Camera size={14} /> 截图解题
                </button>
              </div>
              <p className="hint-text">
                Copilot 模式会根据面试官语音自动回答；截图解题模式不采集音频，按快捷键截屏解题。
              </p>
            </div>

            <div className="side-block">
              <span className="field-label">音频来源</span>
              <div className="segmented">
                <button
                  type="button"
                  className={settings.audioSource === "system" ? "active" : ""}
                  onClick={() => saveSettings({ audioSource: "system" })}
                >
                  <Monitor size={14} /> 系统声音
                </button>
                <button
                  type="button"
                  className={settings.audioSource === "microphone" ? "active" : ""}
                  onClick={() => saveSettings({ audioSource: "microphone" })}
                >
                  <Mic size={14} /> 麦克风
                </button>
              </div>
            </div>

            <div className="side-block">
              <span className="field-label">回答长度</span>
              <div className="segmented">
                {(
                  [
                    ["short", "简短"],
                    ["medium", "标准"],
                    ["long", "详细"],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className={settings.responseLength === value ? "active" : ""}
                    onClick={() => saveSettings({ responseLength: value })}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <Toggle
              checked={settings.autoTranslateEnglish}
              onChange={(checked) =>
                saveSettings({ autoTranslateEnglish: checked })
              }
              label="英文问题自动翻译"
              description="遇到英文提问时，先用一句中文翻译，再给出中文回答。"
            />
          </SectionCard>

          <section className="api-status-card">
            <div className="api-status-head">
              <div className={`api-icon ${configured ? "ok" : ""}`}>
                <Sparkles size={18} />
              </div>
              <div>
                <strong>自定义 AI 接口</strong>
                <span>
                  {configured
                    ? `${settings.customApi.model} · ${settings.customApi.provider}`
                    : "未配置，无法开始答题"}
                </span>
              </div>
            </div>
            <button
              className="btn btn-secondary btn-block"
              onClick={() => onNavigate("settings")}
            >
              <Settings size={15} /> 配置自定义 AI
            </button>
          </section>

          <SectionCard title="全局快捷键">
            <ul className="shortcut-list">
              <li>
                <span>显示 / 隐藏浮窗</span>
                <kbd>⌘⇧H</kbd>
              </li>
              <li>
                <span>立即回答</span>
                <kbd>⌘↩</kbd>
              </li>
              <li>
                <span>截图解题</span>
                <kbd>⌘⇧C</kbd>
              </li>
              <li>
                <span>切换点击穿透</span>
                <kbd>⌘⇧Y</kbd>
              </li>
              <li>
                <span>结束面试</span>
                <kbd>⌘⇧Q</kbd>
              </li>
            </ul>
          </SectionCard>
        </aside>
      </div>
    </div>
  );
}
