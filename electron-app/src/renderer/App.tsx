import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  FileText,
  History,
  MessageSquare,
  Monitor,
  Settings,
  Sparkles,
} from "lucide-react";
import { useAppState } from "./hooks/useAppState";
import type { TabId } from "./types";
import { HistoryPage } from "./pages/HistoryPage";
import { ResumePage } from "./pages/ResumePage";
import { SettingsPage } from "./pages/SettingsPage";
import { SetupPage } from "./pages/SetupPage";

const NAV_ITEMS: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
  { id: "copilot", label: "面试 Copilot", icon: <MessageSquare size={18} /> },
  { id: "resume", label: "简历", icon: <FileText size={18} /> },
  { id: "history", label: "历史记录", icon: <History size={18} /> },
  { id: "settings", label: "设置", icon: <Settings size={18} /> },
];

export function App() {
  const { state, saveSettings, toasts, pushToast } = useAppState();
  const [tab, setTab] = useState<TabId>("copilot");
  const [overlayBusy, setOverlayBusy] = useState(false);

  if (!state) {
    return (
      <div className="boot-screen">
        <Sparkles size={28} />
        <span>正在载入本地数据…</span>
      </div>
    );
  }

  const apiReady = Boolean(
    state.settings.customApi.enabled &&
      state.settings.customApi.baseUrl.trim() &&
      state.settings.customApi.apiKey.trim() &&
      state.settings.customApi.model.trim(),
  );

  const toggleOverlay = async () => {
    setOverlayBusy(true);
    try {
      await window.hireme.toggleOverlay();
    } finally {
      setOverlayBusy(false);
    }
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">
            <Sparkles size={20} />
          </div>
          <div className="brand-copy">
            <strong>HireMe AI</strong>
            <span>Local · 免登录</span>
          </div>
        </div>

        <nav className="nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${tab === item.id ? "active" : ""}`}
              onClick={() => setTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.id === "history" && state.sessions.length > 0 && (
                <em>{state.sessions.length}</em>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="local-badge">
            <span className="local-dot" />
            <div>
              <strong>本地模式</strong>
              <span>数据只保存在这台电脑</span>
            </div>
          </div>
          <div className="api-mini">
            <span className={`mini-dot ${apiReady ? "ok" : "warn"}`} />
            <span>
              {apiReady
                ? `AI · ${state.settings.customApi.model}`
                : "自定义 AI 未配置"}
            </span>
          </div>
          <button
            className="btn btn-secondary btn-block btn-small"
            disabled={overlayBusy}
            onClick={() => void toggleOverlay()}
          >
            {state.overlayVisible ? <EyeOff size={15} /> : <Eye size={15} />}
            {state.overlayVisible ? "隐藏浮窗" : "显示浮窗"}
          </button>
          <div className="version">v{state.version}</div>
        </div>
      </aside>

      <main className="main-area">
        {tab === "copilot" && (
          <SetupPage
            state={state}
            saveSettings={saveSettings}
            pushToast={pushToast}
            onNavigate={setTab}
          />
        )}
        {tab === "resume" && (
          <ResumePage
            state={state}
            saveSettings={saveSettings}
            pushToast={pushToast}
            onNavigate={setTab}
          />
        )}
        {tab === "history" && (
          <HistoryPage state={state} pushToast={pushToast} />
        )}
        {tab === "settings" && (
          <SettingsPage
            state={state}
            saveSettings={saveSettings}
            pushToast={pushToast}
          />
        )}
      </main>

      <div className="toast-stack" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <Monitor size={15} className="toast-icon" />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
