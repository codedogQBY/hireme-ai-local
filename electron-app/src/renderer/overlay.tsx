import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AlertCircle,
  Camera,
  Check,
  Copy,
  CornerDownLeft,
  Loader2,
  MousePointer2,
  RefreshCw,
  Send,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import type { OverlayRuntimeState } from "../shared/types";
import { Markdown } from "./components/Markdown";
import "./overlay.css";

function asrStatusText(state: OverlayRuntimeState): string {
  if (state.mode === "solver") {
    return "截图解题模式";
  }
  if (state.audio.error) {
    return "音频异常";
  }
  switch (state.asr.status) {
    case "listening":
      return "正在聆听";
    case "loading":
      return "模型加载中";
    case "downloading":
      return `模型下载 ${state.asr.progress ?? 0}%`;
    case "ready":
      return "模型已就绪";
    case "error":
      return "识别异常";
    default:
      return "模型未下载";
  }
}

function OverlayApp() {
  const [overlay, setOverlay] = useState<OverlayRuntimeState | null>(null);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let alive = true;
    window.hireme.getOverlayState().then((state) => {
      if (alive) {
        setOverlay(state);
      }
    });
    const unsubscribe = window.hireme.onOverlayState((next) => {
      if (alive) {
        setOverlay(next);
      }
    });
    return () => {
      alive = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!overlay?.overlay.autoScroll) {
      return;
    }
    const element = scrollRef.current;
    if (element) {
      element.scrollTop = element.scrollHeight;
    }
  }, [overlay?.answer, overlay?.overlay.autoScroll]);

  const statusText = useMemo(
    () => (overlay ? asrStatusText(overlay) : "载入中"),
    [overlay],
  );

  if (!overlay) {
    return <div className="overlay-loading">正在载入浮窗…</div>;
  }

  const handleSend = async (text?: string) => {
    const question = (text ?? input).trim();
    if (!question) {
      return;
    }
    setInput("");
    setSending(true);
    try {
      await window.hireme.ask(question);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  };

  const handleCopy = async () => {
    if (!overlay.answer) {
      return;
    }
    await window.hireme.copyText(overlay.answer);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const transcriptText =
    overlay.transcriptPartial || overlay.transcript || overlay.lastQuestion;
  const statusOk =
    overlay.mode === "solver" ||
    (!overlay.audio.error &&
      (overlay.asr.status === "listening" || overlay.asr.status === "ready"));

  return (
    <div
      className="overlay-root"
      style={
        {
          "--overlay-font-size": `${overlay.overlay.fontSize}px`,
        } as React.CSSProperties
      }
    >
      <header className="overlay-header">
        <div className="overlay-brand">
          <div className="overlay-logo">
            <Sparkles size={15} />
          </div>
          <div>
            <strong>HireMe AI</strong>
            <span className={`overlay-status ${statusOk ? "ok" : "warn"}`}>
              <i />
              {statusText}
            </span>
          </div>
        </div>
        <div className="overlay-actions">
          <button
            className="overlay-tool"
            title="截图解题（⌘⇧C）"
            onClick={() => void window.hireme.solveScreenshot(input.trim())}
          >
            <Camera size={15} />
          </button>
          <button
            className="overlay-tool"
            title="点击穿透开关（⌘⇧Y）"
            onClick={() => void window.hireme.setClickThrough(!overlay.clickThrough)}
          >
            <MousePointer2 size={15} />
          </button>
          <button
            className="overlay-tool"
            title="立即重答当前问题（⌘↩）"
            onClick={() => void window.hireme.askLatest()}
          >
            <RefreshCw size={15} />
          </button>
          <button
            className="overlay-tool danger"
            title="结束面试（⌘⇧Q）"
            onClick={() => void window.hireme.stopSession()}
          >
            <Square size={14} />
          </button>
          <button
            className="overlay-tool"
            title="隐藏浮窗（⌘⇧H）"
            onClick={() => void window.hireme.hideOverlay()}
          >
            <X size={16} />
          </button>
        </div>
      </header>

      {overlay.clickThrough && (
        <div className="click-through-banner">
          点击穿透已开启 · 按 ⌘⇧Y 关闭
        </div>
      )}

      <div className="overlay-scroll" ref={scrollRef}>
        {overlay.overlay.showTranscript && transcriptText && (
          <section className="overlay-question">
            <div className="overlay-label">
              {overlay.transcriptPartial ? "正在识别面试官…" : "面试官"}
            </div>
            <p>{transcriptText}</p>
          </section>
        )}

        <section className={`overlay-answer ${overlay.streaming ? "streaming" : ""}`}>
          <div className="overlay-answer-head">
            <div className="overlay-label">
              AI 回答
              {overlay.streaming && (
                <span className="thinking">
                  <Loader2 size={12} className="spin" /> 生成中
                </span>
              )}
            </div>
            {overlay.answer && !overlay.streaming && (
              <button className="copy-btn" onClick={() => void handleCopy()}>
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? "已复制" : "复制"}
              </button>
            )}
          </div>
          {overlay.error && (
            <div className="overlay-error">
              <AlertCircle size={16} />
              <div>
                <span>{overlay.error}</span>
                {overlay.lastQuestion && (
                  <button onClick={() => void handleSend(overlay.lastQuestion)}>
                    重试
                  </button>
                )}
              </div>
            </div>
          )}
          {overlay.answer ? (
            <Markdown text={overlay.answer} />
          ) : (
            !overlay.error && (
              <div className="overlay-placeholder">
                {overlay.streaming
                  ? "正在思考…"
                  : overlay.mode === "solver"
                    ? "点击上方相机按钮或按 ⌘⇧C 截屏解题；也可以在下方输入题目。"
                    : "等待面试官提问，或在下方手动输入问题…"}
              </div>
            )
          )}
        </section>
      </div>

      <footer className="overlay-footer">
        <div className="overlay-input-wrap">
          <input
            ref={inputRef}
            type="text"
            value={input}
            placeholder="输入追问 / 手动提问，Enter 发送…"
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.nativeEvent.isComposing) {
                event.preventDefault();
                void handleSend();
              }
            }}
          />
          <span className="enter-hint">
            <CornerDownLeft size={12} />
          </span>
        </div>
        <button
          className="send-btn"
          disabled={sending || !input.trim()}
          onClick={() => void handleSend()}
          title="发送"
        >
          {sending ? (
            <Loader2 size={16} className="spin" />
          ) : (
            <Send size={15} />
          )}
        </button>
      </footer>
    </div>
  );
}

const container = document.getElementById("root");
if (!container) {
  throw new Error("找不到根节点");
}
createRoot(container).render(
  <React.StrictMode>
    <OverlayApp />
  </React.StrictMode>,
);
