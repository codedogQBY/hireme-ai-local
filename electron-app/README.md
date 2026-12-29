# HireMe AI Local — 可读源码版（Electron + React + TypeScript）

这是按「免账号、本地优先、自定义 AI、保留核心面试功能」重写的干净 Electron 工程，版本 `0.4.0`。

之前的 `app/` 与 `electron-app/` 恢复版来自官方 0.3.64 打包产物：没有 source map，反混淆后仍残留大量 `_0x…` 标识符和 4 万～6 万行的单文件，继续用工具处理也无法变成真正可读的源码。因此这里的旧恢复文件已替换为 TypeScript + React 重写工程；原 0.3.64 本地版源码仍保留在仓库根目录的 `app/` 以及标签 `v0.3.64-local` 中。

> 这是按功能重写的 clean-room 实现，不是官方原始 TypeScript 源码。

## 保留的核心功能

- **免账号 / 本地运行**：没有登录、注册、积分、额度、套餐、官方云端代理、遥测或自动更新。
- **自定义 AI（OpenAI Chat Completions 兼容）**：
  - 内置 OpenAI、DeepSeek、通义千问（DashScope）、Kimi、智谱预设，也支持任意自建 / 中转站；
  - 支持 Base URL、API Key、模型名、关闭思考模式、流式输出和常见参数 400 自动降级重试；
  - 用于 Copilot 答题、追问、截图解题（视觉模型）、英文问题翻译提示、热词扩展、简历分章节；
  - 未配置或关闭自定义 API 时直接报错，不会回退到任何官方云端模型。
- **本地语音识别**：
  - 使用 `sherpa-onnx-node` 在本机运行 `x-asr-480ms-zh-en-int8-20260605`；
  - macOS 系统声音通过 `audiotee` 采集，失败时回退到 `native-audio-node`；也支持麦克风输入；
  - 首次可下载约 169 MB 模型，之后完全本地推理；支持检测本地模型与自动复用 `~/Library/Application Support/HireMe AI Local/local-asr/models/` 下已有模型。
- **面试浮窗**：
  - 透明、无边框、始终置顶；可拖动、缩放；
  - 显示面试官转写、流式 Markdown 回答、复制回答、手动追问、重答、截图解题；
  - 不透明度、字体大小、显示转写、点击穿透、自动滚动；
  - 全局快捷键：显示/隐藏浮窗 `⌘⇧H`、立即回答 `⌘↩`、截图解题 `⌘⇧C`、切换点击穿透 `⌘⇧Y`、结束面试 `⌘⇧Q`。
- **截图解题**：使用 Electron `desktopCapturer` 截取主屏，把图片和问题发送给您配置的视觉模型。
- **简历与资料**：
  - 简历编辑器、岗位 JD、知识库 / 补充资料、回答风格；
  - 本地导入 PDF / DOCX / TXT / MD（`pdfjs-dist` + `mammoth`，不上传文件）；
  - AI 插入 Markdown 章节标题（只加标题，不改原文）；
  - 热词表手动维护与 AI 扩展。
- **历史记录**：每次面试结束或每次得到回答后保存问答；支持展开查看、复制、删除单条会话、清空历史。

## 目录结构

```text
electron-app/
├── package.json
├── tsconfig.json
├── scripts/build.mjs              # esbuild 构建主进程 / worker / preload / 两个渲染页
├── resources/                     # 图标与托盘图片
└── src/
    ├── shared/
    │   ├── types.ts               # 设置、会话、IPC 事件、默认值、服务商预设
    │   └── ipc.ts                 # IPC 频道常量
    ├── main/
    │   ├── index.ts               # Electron 生命周期、IPC 注册、全局快捷键
    │   ├── controller.ts          # 会话编排：录音 → ASR → AI → 浮窗 → 历史
    │   ├── windows.ts             # 主窗口与浮窗管理
    │   ├── store.ts               # 本地 JSON 存储（原子写入、0600 权限）
    │   ├── screenshot.ts          # 主屏截图
    │   ├── resumeParser.ts        # PDF / DOCX / TXT / MD 解析
    │   ├── ai/
    │   │   ├── client.ts          # 自定义 API 请求、SSE、参数降级重试
    │   │   ├── prompts.ts         # 回答 / 截图 / 热词 / 简历分章节提示词
    │   │   └── types.ts
    │   └── audio/
    │       ├── audioCapture.ts    # AudioTee / native-audio-node 采集与 PCM 归一化
    │       ├── localAsr.ts        # 模型检查、下载、utilityProcess 管理
    │       └── asr-worker.ts      # sherpa-onnx 在线识别 worker
    ├── preload/index.ts           # contextBridge 暴露 window.hireme
    └── renderer/
        ├── main.tsx / App.tsx     # 主窗口
        ├── pages/                 # Copilot、简历、历史、设置
        ├── overlay.tsx            # 面试浮窗
        ├── components/            # Markdown、通用 UI 组件
        ├── hooks/useAppState.ts   # 状态订阅、乐观保存与防抖
        ├── styles.css / overlay.css
        └── index.html / overlay.html
```

## 构建与运行

要求 **Node.js 22+**（Electron 40 的安装脚本要求 `>= 22.12.0`；本工程用 Node `22.23.2` 验证）。

```bash
cd electron-app
npm install
npm run typecheck
npm run build
npm start
```

- `npm start` 会先构建再启动 Electron；调试主窗口可加 `HIREME_DEVTOOLS=1 npm start`。
- 数据文件：`~/Library/Application Support/HireMe AI Local/hireme-local.json`。
- 本地 ASR 模型目录与 0.3.64 本地版一致：`~/Library/Application Support/HireMe AI Local/local-asr/models/`，已有模型会直接复用。

## 验证记录（2026-12-29）

- `npm run typecheck`、`npm run build` 在 Node `22.23.2` 下通过。
- 使用 Electron `40.10.3` 实际启动主窗口与浮窗，界面渲染正常。
- 本地模拟 OpenAI 兼容服务验证通过：
  - 连接测试返回 `pong`；
  - 热词扩展成功解析并写入热词表；
  - 简历 AI 分章节返回 Markdown 标题；
  - 手动提问、流式 Markdown 回答、复制、历史保存正常；
  - 浮窗隐藏后状态仍保留（`overlay:get-state`）。
- 本地 ASR 自检通过：模型加载耗时约 `2.7s`；`AudioTee` 系统声音采集启动成功。
- **端到端链路验证通过**：开始 Copilot 会话 → `AudioTee` 采集系统声音 → 本地 sherpa-onnx 识别出「请介绍一下你最近做过的项目」→ 自动调用自定义 AI 流式回答 → 写入本次会话记录。
- PDF / DOCX 解析已用样例文件分别验证，可提取出中文文本。
- 截图解题的权限边界：开发态 Electron 二进制未获得 macOS「录屏与系统录音」权限时，`desktopCapturer` 返回空缩略图，浮窗会显示权限提示与重试；授予权限后才会真正截屏。该项在未授权的开发环境里未能完成真实截屏验证。

## 与 0.3.64 本地版的差异

这是为了可读和可维护而做的**简化重写**，没有 1:1 复刻 0.3.64 构建产物的全部边缘功能。以下原版 / 旧本地版功能未包含：

- 说话人区分 / 声纹；
- 手机扫码同步 / 双机位中继；
- 手机端页面 `m-solve.html` / `mobile-page.html`；
- 反检测伪装、隐藏 Dock、进程伪装；
- 模拟面试、笔记窗口、眼镜设备探测等扩展功能；
- 连续自动截屏监听（当前为按快捷键 / 点按钮截图解题）；
- 面试录音保存、云端复盘 / 回放；
- 旧版“连续多问题缓存 / 回声消除 / 复杂音频重启”策略（当前是直接在线识别 + 静音端点切句）。

现有 Release 中的 `HireMe-AI-0.3.64-local-arm64.dmg` 仍由标签 `v0.3.64-local` 中的旧版 `app/` 构建，不包含本目录的重写代码。本目录目前是可读的源码工程，尚未配置 `electron-builder` / `electron-forge` 的 DMG 打包与签名流程。

## 安全与隐私说明

- 所有设置、API Key、简历和历史都保存在本机 `hireme-local.json`（文件权限 `0600`），不会上传到官方服务器；请自行保管该文件，不要把它提交到 Git。
- 网络请求只发生在：自定义 AI 接口、首次下载本地 ASR 模型（`jidaxia.ai` / `interviewasssistant.com`）。
- 截图解题会把截图发送给您配置的视觉模型；请确认所用服务商与中转站可信。
