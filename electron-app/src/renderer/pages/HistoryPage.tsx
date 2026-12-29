import React, { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Trash2,
} from "lucide-react";
import type { PublicState, ToastMessage } from "../../shared/types";
import { formatDateTime, formatDuration } from "../utils";
import { Badge, PageHeader } from "../components/ui";

interface HistoryPageProps {
  state: PublicState;
  pushToast: (type: ToastMessage["type"], message: string) => void;
}

export function HistoryPage({ state, pushToast }: HistoryPageProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpanded((previous) => {
      const next = new Set(previous);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const copy = async (id: string, text: string) => {
    await window.hireme.copyText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1500);
  };

  const handleClear = async () => {
    if (!window.confirm("确定清空全部面试历史？此操作不可撤销。")) {
      return;
    }
    await window.hireme.clearHistory();
    pushToast("info", "历史记录已清空");
  };

  return (
    <div className="page">
      <PageHeader
        title="历史记录"
        subtitle="每次结束面试后，问答记录会自动保存在本机。"
        actions={
          state.sessions.length > 0 ? (
            <button className="btn btn-ghost" onClick={() => void handleClear()}>
              <Trash2 size={15} /> 清空历史
            </button>
          ) : undefined
        }
      />

      {state.sessions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <Clock size={26} />
          </div>
          <h3>还没有面试记录</h3>
          <p>开始一次面试并得到回答后，记录会自动出现在这里。</p>
        </div>
      ) : (
        <div className="history-list">
          {state.sessions.map((session) => {
            const isOpen = expanded.has(session.id);
            return (
              <article key={session.id} className="card history-card">
                <div className="history-head">
                  <button
                    className="history-toggle"
                    onClick={() => toggle(session.id)}
                  >
                    {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                    <div>
                      <strong>{session.title}</strong>
                      <span>
                        {formatDateTime(session.startedAt)}
                        {" · "}
                        {formatDuration(session.startedAt, session.endedAt ?? undefined)}
                        {" · "}
                        {session.entries.length} 条回答
                      </span>
                    </div>
                  </button>
                  <div className="history-head-actions">
                    <Badge tone={session.mode === "copilot" ? "accent" : "neutral"}>
                      {session.mode === "copilot" ? "Copilot" : "截图解题"}
                    </Badge>
                    <button
                      className="icon-btn"
                      title="删除这次记录"
                      onClick={async () => {
                        if (window.confirm("删除这次面试记录？")) {
                          await window.hireme.deleteSession(session.id);
                          pushToast("info", "已删除");
                        }
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                {isOpen && (
                  <div className="history-entries">
                    {session.entries.map((entry) => (
                      <div key={entry.id} className="history-entry">
                        <div className="history-q">
                          <Badge tone="neutral">
                            {entry.kind === "screenshot"
                              ? "截图"
                              : entry.kind === "manual"
                                ? "手动"
                                : "面试官"}
                          </Badge>
                          <span>{entry.question}</span>
                        </div>
                        <div className="history-a">{entry.answer}</div>
                        <button
                          className="copy-inline"
                          onClick={() => void copy(entry.id, entry.answer)}
                        >
                          {copiedId === entry.id ? (
                            <>
                              <Check size={13} /> 已复制
                            </>
                          ) : (
                            <>
                              <Copy size={13} /> 复制回答
                            </>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
