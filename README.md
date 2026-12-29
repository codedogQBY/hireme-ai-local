# HireMe AI Local

免账号、本地优先、可接入自定义 AI 的 macOS 面试助手。当前主分支是可直接阅读和维护的 **Electron + React + TypeScript** 源码工程。

> 非官方修改版，与原开发者无关。仅用于学习、研究与个人使用，请勿用于商业用途。

## 当前源码

源码位于 [`electron-app/`](electron-app/README.md)，版本 `0.4.0`，是 clean-room 重写，不是官方原始 TypeScript 工程。

保留的核心功能：

- **免账号使用**：无登录、注册、积分、套餐、官方云端代理、遥测和自动更新。
- **自定义 AI**：支持任意 OpenAI Chat Completions 兼容接口，内置 OpenAI、DeepSeek、通义千问、Kimi、智谱预设，支持流式输出、思考开关、参数自动降级和视觉输入。
- **本地语音识别**：通过 `sherpa-onnx-node` 在本机运行中文/英文模型；支持 macOS 系统声音和麦克风采集。
- **面试浮窗**：透明置顶、流式 Markdown 回答、手动追问、重答、复制、字体/透明度/点击穿透和全局快捷键。
- **截图解题**：使用 Electron `desktopCapturer` 截图并发送到自定义视觉模型。
- **本地资料**：简历编辑、岗位 JD、知识库、热词扩展、简历分章节，以及 PDF / DOCX / TXT / MD 本地解析。
- **历史记录**：会话保存在本机 `~/Library/Application Support/HireMe AI Local/hireme-local.json`。

详细功能、目录结构和限制见 [`electron-app/README.md`](electron-app/README.md)。

## 仓库目录

- `electron-app/`：0.4.0 可读 Electron + React + TypeScript 重写工程。
- `app/`：原 0.3.64 本地版源码包，保留在主分支，用于对应现有 Release DMG。
- `tools/`、`SHA256SUMS`：0.3.64 源码包的提取/反混淆脚本与校验值。

## 构建运行

需要 **Node.js 22+**（Electron 40 的安装要求）。

```bash
cd electron-app
npm install
npm run typecheck
npm run build
npm start
```

开发和运行不需要官方账号。未配置自定义 AI 时会直接提示，不会回退到官方云端模型。首次下载本地 ASR 模型后，语音识别完全在本机完成。

## 现有 Release

[v0.3.64-local](https://github.com/codedogQBY/hireme-ai-local/releases/tag/v0.3.64-local) 中的 `HireMe-AI-0.3.64-local-arm64.dmg` 是此前基于 0.3.64 构建产物制作的 Apple Silicon 安装包，**尚未由当前 0.4.0 源码重新打包**。

旧的 0.3.64 本地版源码同时保留在主分支 `app/` 和 Git 标签 `v0.3.64-local` 中。

## 验证状态

- `npm run typecheck` 与 `npm run build` 通过（Node `22.23.2`）。
- Electron `40.10.3` 实际启动验证通过。
- 已验证：系统音频采集 → 本地 ASR 识别 → 自定义 OpenAI 兼容接口流式回答 → 浮窗显示并保存历史。
- 已验证：设置保存、连接测试、热词扩展、简历分章节、PDF / DOCX 解析。
- 截图解题需要给应用授予 macOS「录屏与系统录音」权限，并对接支持视觉输入的模型。

## 限制

- 当前源码尚未配置 `electron-builder` / `electron-forge` 的 DMG 打包流程。
- 不包含说话人区分/声纹、手机扫码同步、模拟面试、反检测伪装、连续自动截屏、云端复盘等旧版边缘功能。
- 自定义 API 会收到你发送的问题、简历片段或截图；请自行确认服务商可信并妥善保管本地配置文件。
