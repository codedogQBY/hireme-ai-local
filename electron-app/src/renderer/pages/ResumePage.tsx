import React, { useMemo, useState } from "react";
import {
  FileText,
  Loader2,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
} from "lucide-react";
import type {
  AppSettings,
  DeepPartial,
  PublicState,
  ToastMessage,
} from "../../shared/types";
import type { TabId } from "../types";
import { PageHeader, SectionCard } from "../components/ui";

interface ResumePageProps {
  state: PublicState;
  saveSettings: (patch: DeepPartial<AppSettings>) => void;
  pushToast: (type: ToastMessage["type"], message: string) => void;
  onNavigate: (tab: TabId) => void;
}

export function ResumePage({
  state,
  saveSettings,
  pushToast,
  onNavigate,
}: ResumePageProps) {
  const { settings } = state;
  const [importing, setImporting] = useState(false);
  const [splitting, setSplitting] = useState(false);
  const resume = settings.resumeText;
  const stats = useMemo(() => {
    const lines = resume ? resume.split("\n").length : 0;
    const sections = (resume.match(/^##\s+/gm) ?? []).length;
    return { chars: resume.length, lines, sections };
  }, [resume]);

  const handleImport = async () => {
    setImporting(true);
    try {
      const result = await window.hireme.importResumeFile();
      if (result.ok && result.text) {
        saveSettings({ resumeText: result.text });
        pushToast("success", `已导入 ${result.fileName ?? "简历"}`);
      } else if (result.error && result.error !== "已取消") {
        pushToast("error", result.error);
      }
    } finally {
      setImporting(false);
    }
  };

  const handleSplit = async () => {
    setSplitting(true);
    try {
      const result = await window.hireme.splitResume();
      if (result.ok && result.text) {
        saveSettings({ resumeText: result.text });
        pushToast("success", "已用 AI 插入章节标题，原文未改动");
      } else {
        pushToast("error", result.error ?? "分章节失败");
      }
    } finally {
      setSplitting(false);
    }
  };

  return (
    <div className="page">
      <PageHeader
        title="简历"
        subtitle="简历只保存在本机，PDF / DOCX / TXT 解析也在本机完成，不会上传到任何官方服务器。"
        actions={
          <>
            <button
              className="btn btn-secondary"
              disabled={importing}
              onClick={() => void handleImport()}
            >
              {importing ? (
                <Loader2 size={16} className="spin" />
              ) : (
                <Upload size={16} />
              )}
              导入 PDF / DOCX / TXT
            </button>
            <button
              className="btn btn-primary"
              disabled={splitting || resume.trim().length < 300}
              title={resume.trim().length < 300 ? "至少输入 300 字" : ""}
              onClick={() => void handleSplit()}
            >
              {splitting ? (
                <Loader2 size={16} className="spin" />
              ) : (
                <Wand2 size={16} />
              )}
              AI 分章节
            </button>
          </>
        }
      />

      <div className="resume-grid">
        <SectionCard
          title="简历内容"
          description={`${stats.chars} 字 · ${stats.lines} 行 · ${stats.sections} 个章节标题`}
          actions={
            resume ? (
              <button
                className="btn btn-ghost btn-small"
                onClick={() => {
                  if (window.confirm("确定清空当前简历内容？")) {
                    saveSettings({ resumeText: "" });
                  }
                }}
              >
                <Trash2 size={14} /> 清空
              </button>
            ) : undefined
          }
          className="resume-editor-card"
        >
          <textarea
            className="resume-editor"
            value={resume}
            placeholder="在这里粘贴简历全文，或点击上方「导入」选择 PDF / DOCX / TXT 文件…"
            onChange={(event) => saveSettings({ resumeText: event.target.value })}
          />
        </SectionCard>

        <aside className="resume-side">
          <SectionCard title="使用建议">
            <ul className="tips-list">
              <li>
                <strong>写清楚结果</strong>
                <span>用数字描述成果，例如「延迟降低 40%」「支撑 10 万 QPS」。</span>
              </li>
              <li>
                <strong>对齐岗位 JD</strong>
                <span>把 JD 放到面试页，AI 会优先围绕岗位要求组织回答。</span>
              </li>
              <li>
                <strong>项目细节放知识库</strong>
                <span>简历放不下但想讲的架构、取舍和踩坑，放到「知识库 / 补充资料」。</span>
              </li>
              <li>
                <strong>热词减少听错</strong>
                <span>把公司名、框架名、技术名词加入热词，AI 回答时会使用正确写法。</span>
              </li>
            </ul>
          </SectionCard>

          <SectionCard title="当前资料">
            <div className="stat-list">
              <div>
                <span>简历字数</span>
                <strong>{stats.chars}</strong>
              </div>
              <div>
                <span>岗位 JD</span>
                <strong>{settings.jobDescription.length} 字</strong>
              </div>
              <div>
                <span>知识库</span>
                <strong>{settings.extraContext.length} 字</strong>
              </div>
              <div>
                <span>热词</span>
                <strong>{settings.hotwords.length} 个</strong>
              </div>
            </div>
            <button
              className="btn btn-secondary btn-block"
              onClick={() => onNavigate("settings")}
            >
              <Sparkles size={15} /> 管理热词与 AI 设置
            </button>
          </SectionCard>
        </aside>
      </div>
    </div>
  );
}
