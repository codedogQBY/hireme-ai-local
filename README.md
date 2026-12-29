# HireMe AI Local（0.3.64 · Apple Silicon）

基于 HireMe AI 0.3.64 macOS 客户端构建的**免账号本地版**：去掉登录与官方云端依赖，保留面试辅助核心功能，并让 AI 能力改为接入你自己的 OpenAI 兼容接口。

> 非官方修改版，与原开发者无关。原应用及相关权利归其权利人所有。本项目仅用于学习、研究与个人使用，请勿用于商业用途。

## 下载安装

- Release 页面：<https://github.com/codedogQBY/hireme-ai-local/releases/latest>
- 安装包：`HireMe-AI-0.3.64-local-arm64.dmg`（仅 Apple Silicon / arm64，252 MB）
- SHA-256：`e2ed686d9327ab5b79c7e248037145a3c95480ed416819cdca6a8bb8bd6b62c3`

安装步骤：

1. 打开 DMG，把 `HireMe AI Local.app` 拖进「应用程序」。
2. 安装包为 **ad-hoc 签名、未公证**。首次打开如被系统拦截，请右键点应用 →「打开」，或到「系统设置 → 隐私与安全性」里允许打开；也可以在终端执行：

   ```bash
   xattr -dr com.apple.quarantine "/Applications/HireMe AI Local.app"
   ```

3. 首次使用需要在「系统设置 → 隐私与安全性 → 录屏与系统录音」中授权「HireMe AI Local」；使用麦克风时再授予麦克风权限。
4. 应用名称为 `HireMe AI Local`，Bundle ID 为 `com.hiremeai.desktop.local`，数据目录为 `~/Library/Application Support/HireMe AI Local`，与原官方版互不影响。

## 这个版本改了什么

### 1. 免账号使用

- 去掉了登录 / 注册 / 验证码、账号信息、额度、PRO、积分、签到、充值 / 套餐、退出登录等账号体系与入口。
- 启动后直接进入主界面，不再访问官方账号接口。
- 所有数据本地保存，包括简历、偏好、历史会话、热词缓存等；不随账号同步。

### 2. 自定义 AI（OpenAI 兼容接口）

在「主界面底部 → 高级设置 → 模型与解题 → 自定义 API（用自己的额度）」中配置并开启：

- 内置快捷服务商：OpenAI、DeepSeek、通义千问（DashScope）、Kimi（月之暗面）、智谱（BigModel）
- 也可选择「自定义 / 中转站」，填写任意兼容 OpenAI Chat Completions 的 Base URL、API Key 和模型名
- 可勾选「关闭思考」以适配部分默认先思考的推理模型

开启后，以下能力都走你填写的 API：

- Copilot 实时答题与追问
- 截图解题 / Debug（需要模型支持图片输入）
- 英文问题自动翻译
- 热词扩展、简历自动分章节

**不会回退官方 AI**：未配置自定义 API 时会直接提示未配置，不会连接任何官方云端模型。

### 3. 本地语音识别

- 本地语音识别始终开启，不再向官方申请 ASR Token，也不上传音频。
- 首次启动会联网下载约 169 MB 的识别模型（`x-asr-480ms-zh-en-int8-20260605`），下载完成后语音识别全程在本机进行；模型缓存在数据目录 `local-asr/` 下。
- 说话人区分 / 声纹使用应用自带的本地模型，不上传录音。
  模型下载地址：
  - `https://jidaxia.ai/releases/local-asr-x-asr-480ms-zh-en-int8-20260605.zip`
  - `https://interviewasssistant.com/releases/local-asr-x-asr-480ms-zh-en-int8-20260605.zip`

### 4. 本地解析与保存

- 简历内容、偏好设置、面试会话、热词缓存均保存在本机数据目录。
- 简历 PDF / DOCX / TXT 解析使用应用内置的本地库，不上传文件。
- 简历编辑与草稿自动保存到本机；本地保存面试录音功能保留。

### 5. 已停用的官方云端功能

以下功能依赖官方服务器，已在本地版中停用，且不会在后台回退请求官方接口：

- 登录 / 注册 / 账号信息与 Token 刷新
- 官方云端 AI Copilot 代理、额度、积分、签到、充值、套餐、账单
- 官方云端 ASR Token、云端转写与云端校正
- 模拟面试
- 云端简历分析与优化（「简历优化」页保留为本地简历编辑器，分析会提示未启用）
- 云端复盘 / 云端回放 / 面试记录上传
- 手机扫码同步 / 双机位中继
- 推送通知、活动推荐、问卷、客服 Agent
- 遥测 / 分析上报、自动更新检查
- 语音播报答案（依赖官方 TTS，已隐藏开关）

界面中与本版本无关的积分档位、语音播报开关、检查更新按钮也已隐藏。

## 仓库结构

```text
.
├── app/                    # 本地版代码（由官方 0.3.64 构建产物反混淆 / 格式化并修改）
│   ├── package.json        # 应用依赖清单（productName: HireMe AI Local）
│   ├── out/
│   │   ├── main/           # Electron 主进程（本地模式开关、本地存储、自定义 AI 等）
│   │   ├── preload/        # contextBridge / IPC
│   │   └── renderer/       # React 主界面与本地解析库（pdfjs、mammoth 等）
│   └── src/main/           # 截图解题 / 手机端静态页面
├── electron-app/           # 还原出的标准 Electron 工程（src/main + src/preload + src/renderer + 构建脚本）
├── tools/                  # ASAR 提取与反混淆参考脚本
├── SHA256SUMS              # app/ 下文件校验值
└── README.md
```

## 说明与限制

- 本仓库中的 `app/` 是从官方 0.3.64 构建产物（`app.asar`）解包、反混淆、格式化后修改得到的**构建级代码**，不是原始 TypeScript / TSX 工程，也没有 source map，变量名仍有 `_0x…` 形态。
- `electron-app/` 是借助 `reverse-engineer-anything`（REA）+ Wakaru 恢复并重新工程化的标准 Electron 项目：主进程拆分为入口 + 161 个 chunks，渲染层拆分为入口 + 19 个 chunks + 原懒加载 chunk，`npm run build` 会生成 `dist/`；已实际装回 Electron 40.10.3 外壳并验证启动、自定义 API 连接与热词扩展通过。详见 `electron-app/README.md`。由于原始 source map 不存在，变量名与组件名未完全还原为原始工程命名。
- 仓库不包含 `node_modules`、Electron 运行时、原生二进制（`audiotee`、说话人模型、sherpa-onnx 等）与原始 `.app` 资源；要生成可运行安装包，需要以官方 0.3.64 应用包为基础替换 `app.asar`，并同时重算 `ElectronAsarIntegrity` 后再签名。
- 本次发布的 DMG 为 arm64 版本，ad-hoc 签名未做 Apple 公证；DMG 内使用的 `app.asar` 头部哈希为 `578d0132f3039d25379f3f03e6bbf1fbedb9b7337ce5ab6571f3c60b858194eb`。
- 本地版测试覆盖了免登录启动、自定义 API 连接与热词扩展、未配置时的不回退、本地存储读写、本机 ASR 模型下载；真实面试收音链路需要在目标 Mac 上授予系统音频 / 麦克风权限后使用。
- 截图解题需要你接入的模型支持视觉输入；自定义 API 需兼容 OpenAI Chat Completions 协议。
