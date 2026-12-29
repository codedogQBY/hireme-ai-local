import React, { useState } from "react";
import {
  CheckCircle2,
  CircleAlert,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  RefreshCw,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import {
  PROVIDER_PRESETS,
  type AppSettings,
  type DeepPartial,
  type ProviderId,
  type PublicState,
  type ToastMessage,
} from "../../shared/types";
import {
  Badge,
  Field,
  PageHeader,
  SectionCard,
  Toggle,
} from "../components/ui";

interface SettingsPageProps {
  state: PublicState;
  saveSettings: (patch: DeepPartial<AppSettings>) => void;
  pushToast: (type: ToastMessage["type"], message: string) => void;
}

const ASR_LABELS: Record<PublicState["asr"]["status"], string> = {
  missing: "模型未下载",
  downloading: "下载中",
  loading: "加载中",
  ready: "已就绪",
  listening: "正在聆听",
  error: "异常",
};

export function SettingsPage({
  state,
  saveSettings,
  pushToast,
}: SettingsPageProps) {
  const { settings, asr } = state;
  const api = settings.customApi;
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [hotwordInput, setHotwordInput] = useState("");
  const [expanding, setExpanding] = useState(false);
  const [asrBusy, setAsrBusy] = useState(false);

  const handleProviderChange = (provider: ProviderId) => {
    if (provider === "custom") {
      saveSettings({ customApi: { provider } });
      return;
    }
    const preset = PROVIDER_PRESETS[provider];
    saveSettings({
      customApi: {
        provider,
        baseUrl: preset.baseUrl,
        model: preset.model,
      },
    });
    setTestResult(null);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const result = await window.hireme.testCustomApi(api);
      setTestResult(result);
    } catch (error) {
      setTestResult({
        ok: false,
        message: error instanceof Error ? error.message : String(error),
      });
    } finally {
      setTesting(false);
    }
  };

  const addHotwords = (raw: string) => {
    const incoming = raw
      .split(/[,，、\n]/)
      .map((term) => term.trim())
      .filter((term) => term.length >= 2 && term.length <= 30);
    if (incoming.length === 0) {
      return;
    }
    const existing = new Set(settings.hotwords.map((term) => term.toLowerCase()));
    const merged = [
      ...settings.hotwords,
      ...incoming.filter((term) => !existing.has(term.toLowerCase())),
    ].slice(0, 200);
    saveSettings({ hotwords: merged });
    setHotwordInput("");
  };

  const removeHotword = (term: string) => {
    saveSettings({
      hotwords: settings.hotwords.filter((item) => item !== term),
    });
  };

  const handleExpandHotwords = async () => {
    setExpanding(true);
    try {
      const result = await window.hireme.expandHotwords();
      if (result.ok) {
        pushToast(
          "success",
          result.terms && result.terms.length > 0
            ? `已新增 ${result.terms.length} 个热词`
            : "没有新增热词",
        );
      } else {
        pushToast("error", result.error ?? "扩展失败");
      }
    } finally {
      setExpanding(false);
    }
  };

  const handleTestAsr = async () => {
    setAsrBusy(true);
    try {
      const result = await window.hireme.testLocalAsr();
      pushToast(result.ok ? "success" : "error", result.message);
    } finally {
      setAsrBusy(false);
    }
  };

  const handleDownloadAsr = async () => {
    setAsrBusy(true);
    try {
      const result = await window.hireme.downloadAsrModel();
      if (result.ok) {
        pushToast("success", "本地识别模型下载完成");
      } else if (result.error) {
        pushToast("error", result.error);
      }
    } finally {
      setAsrBusy(false);
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="设置"
        subtitle="所有配置仅保存在本机；除了你的自定义 AI 接口和首次模型下载，不会连接其他服务器。"
      />

      <div className="settings-stack">
        <SectionCard
          title="自定义 AI 接口"
          description="支持任意 OpenAI Chat Completions 兼容接口：OpenAI、DeepSeek、通义千问、Kimi、智谱或自建/中转站。"
          actions={
            <Badge tone={api.enabled ? "success" : "neutral"}>
              {api.enabled ? "已开启" : "已关闭"}
            </Badge>
          }
        >
          <div className="settings-grid">
            <Field label="服务商">
              <select
                value={api.provider}
                onChange={(event) =>
                  handleProviderChange(event.target.value as ProviderId)
                }
              >
                {(Object.keys(PROVIDER_PRESETS) as ProviderId[]).map((id) => (
                  <option key={id} value={id}>
                    {PROVIDER_PRESETS[id].label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="模型名称">
              <input
                type="text"
                value={api.model}
                placeholder="例如 gpt-4o-mini / deepseek-chat"
                onChange={(event) =>
                  saveSettings({ customApi: { model: event.target.value } })
                }
              />
            </Field>
            <Field
              label="API Base URL"
              hint="可以填到 /v1，例如 https://api.deepseek.com/v1；完整 /chat/completions 地址也可以。"
            >
              <input
                type="url"
                value={api.baseUrl}
                placeholder="https://your-api.example.com/v1"
                onChange={(event) =>
                  saveSettings({ customApi: { baseUrl: event.target.value } })
                }
              />
            </Field>
            <Field label="API Key">
              <div className="input-with-icon">
                <input
                  type={showKey ? "text" : "password"}
                  value={api.apiKey}
                  placeholder="sk-..."
                  autoComplete="off"
                  onChange={(event) =>
                    saveSettings({ customApi: { apiKey: event.target.value } })
                  }
                />
                <button
                  type="button"
                  className="icon-btn"
                  title={showKey ? "隐藏" : "显示"}
                  onClick={() => setShowKey((value) => !value)}
                >
                  {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </Field>
          </div>

          <div className="settings-switches">
            <Toggle
              checked={api.enabled}
              onChange={(checked) =>
                saveSettings({ customApi: { enabled: checked } })
              }
              label="启用自定义 API"
              description="关闭后不会发送任何 AI 请求。"
            />
            <Toggle
              checked={api.disableThinking}
              onChange={(checked) =>
                saveSettings({ customApi: { disableThinking: checked } })
              }
              label="关闭思考模式"
              description="兼容 DeepSeek / Qwen 等默认先思考的模型；OpenAI 推理模型会降低 reasoning_effort。"
            />
          </div>

          <div className="settings-actions">
            <button
              className="btn btn-primary"
              disabled={testing}
              onClick={() => void handleTest()}
            >
              {testing ? (
                <Loader2 size={16} className="spin" />
              ) : (
                <Sparkles size={16} />
              )}
              测试连接
            </button>
            {testResult && (
              <div className={`inline-result ${testResult.ok ? "ok" : "error"}`}>
                {testResult.ok ? (
                  <CheckCircle2 size={16} />
                ) : (
                  <CircleAlert size={16} />
                )}
                <span>{testResult.message}</span>
              </div>
            )}
          </div>
        </SectionCard>

        <SectionCard
          title="本地语音识别"
          description="使用 sherpa-onnx 在本机离线识别，音频不会上传。首次使用需要下载约 169 MB 的模型（仅下载一次）。"
          actions={
            <Badge
              tone={
                asr.status === "ready" || asr.status === "listening"
                  ? "success"
                  : asr.status === "error"
                    ? "danger"
                    : "warning"
              }
            >
              {ASR_LABELS[asr.status]}
            </Badge>
          }
        >
          <div className="asr-card">
            <div className="asr-info">
              <div className="asr-status-line">
                <strong>{ASR_LABELS[asr.status]}</strong>
                {asr.status === "downloading" && (
                  <span>{asr.progress ?? 0}%</span>
                )}
              </div>
              {asr.detail && <p className="hint-text">{asr.detail}</p>}
              <code className="model-path">{asr.modelPath}</code>
              {asr.status === "downloading" && (
                <div className="progress-bar">
                  <span style={{ width: `${asr.progress ?? 0}%` }} />
                </div>
              )}
            </div>
            <div className="asr-actions">
              {asr.status === "missing" || asr.status === "error" ? (
                <button
                  className="btn btn-primary"
                  disabled={asrBusy}
                  onClick={() => void handleDownloadAsr()}
                >
                  {asrBusy ? (
                    <Loader2 size={16} className="spin" />
                  ) : (
                    <Download size={16} />
                  )}
                  下载模型
                </button>
              ) : null}
              <button
                className="btn btn-secondary"
                disabled={asrBusy || asr.status === "missing"}
                onClick={() => void handleTestAsr()}
              >
                {asrBusy ? (
                  <Loader2 size={16} className="spin" />
                ) : (
                  <RefreshCw size={16} />
                )}
                检测本地模型
              </button>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="热词表"
          description="技术名词、公司名、产品名会一起发送给 AI，帮助识别和书写更准确。"
          actions={
            <>
              <Badge tone="neutral">{settings.hotwords.length} 个</Badge>
              <button
                className="btn btn-secondary btn-small"
                disabled={expanding}
                onClick={() => void handleExpandHotwords()}
              >
                {expanding ? (
                  <Loader2 size={14} className="spin" />
                ) : (
                  <Wand2 size={14} />
                )}
                AI 扩展热词
              </button>
            </>
          }
        >
          <div className="hotword-input-row">
            <input
              type="text"
              value={hotwordInput}
              placeholder="输入热词，用逗号分隔或按 Enter 添加…"
              onChange={(event) => setHotwordInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addHotwords(hotwordInput);
                }
              }}
            />
            <button
              className="btn btn-secondary"
              onClick={() => addHotwords(hotwordInput)}
            >
              <Plus size={15} /> 添加
            </button>
          </div>
          {settings.hotwords.length === 0 ? (
            <p className="hint-text">
              还没有热词。可以手动添加，或点击「AI 扩展热词」从简历和 JD 自动提取。
            </p>
          ) : (
            <div className="chips">
              {settings.hotwords.map((term) => (
                <span key={term} className="chip">
                  {term}
                  <button
                    type="button"
                    title="移除"
                    onClick={() => removeHotword(term)}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard
          title="浮窗外观与控制"
          description="浮窗始终置顶显示；点击穿透开启后鼠标会直接落到下方窗口，用快捷键或关闭穿透后再操作。"
        >
          <div className="settings-grid">
            <Field
              label={`不透明度 ${Math.round(settings.overlay.opacity * 100)}%`}
            >
              <input
                type="range"
                min={40}
                max={100}
                value={Math.round(settings.overlay.opacity * 100)}
                onChange={(event) =>
                  saveSettings({
                    overlay: { opacity: Number(event.target.value) / 100 },
                  })
                }
              />
            </Field>
            <Field label={`字体大小 ${settings.overlay.fontSize}px`}>
              <input
                type="range"
                min={12}
                max={22}
                value={settings.overlay.fontSize}
                onChange={(event) =>
                  saveSettings({
                    overlay: { fontSize: Number(event.target.value) },
                  })
                }
              />
            </Field>
          </div>
          <div className="settings-switches">
            <Toggle
              checked={settings.overlay.showTranscript}
              onChange={(checked) =>
                saveSettings({ overlay: { showTranscript: checked } })
              }
              label="浮窗显示面试官问题"
              description="显示本地识别出的面试官问题，方便核对有没有听对。"
            />
            <Toggle
              checked={settings.overlay.clickThrough}
              onChange={(checked) =>
                saveSettings({ overlay: { clickThrough: checked } })
              }
              label="点击穿透"
              description="开启后鼠标会穿过浮窗；关闭请按 ⌘⇧Y（可在主窗口快捷键中查看）。"
            />
            <Toggle
              checked={settings.overlay.autoScroll}
              onChange={(checked) =>
                saveSettings({ overlay: { autoScroll: checked } })
              }
              label="回答自动滚动到末尾"
              description="流式输出时自动跟随最新内容。"
            />
          </div>
        </SectionCard>

        <SectionCard title="全局快捷键">
          <div className="shortcut-grid">
            {[
              ["显示 / 隐藏浮窗", settings.shortcuts.toggleOverlay],
              ["立即回答当前问题", settings.shortcuts.answerNow],
              ["截图解题", settings.shortcuts.screenshot],
              ["切换点击穿透", settings.shortcuts.toggleClickThrough],
              ["结束面试", settings.shortcuts.endSession],
            ].map(([label, accelerator]) => (
              <div key={label} className="shortcut-row">
                <span>{label}</span>
                <kbd>{accelerator.replace("CommandOrControl", "⌘")}</kbd>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
