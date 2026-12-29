# HireMe AI Local — 标准 Electron 工程（恢复版）

这是从 `app/`（HireMe AI 0.3.64 构建产物）使用 **reverse-engineer-anything (REA)** 流程与 **Wakaru** 还原出来的标准 Electron 项目结构：

```text
electron-app/
├── package.json              # 标准 Electron 入口：main = dist/main/index.js
├── scripts/build.mjs         # esbuild 构建主进程 / preload，并复制 worker 与渲染层
├── resources/                # 托盘图标等开发期资源（从官方 0.3.64 应用复制）
└── src/
    ├── main/
    │   ├── index.js          # 主进程入口（46,141 行，Wakaru 从 app.asar 主入口还原）
    │   ├── chunks/           # 161 个按作用域拆分的主进程模块（vendor / 功能块）
    │   ├── workers/          # local-asr-process.js / worker.js / region-capture.js
    │   └── pages/            # m-solve.html / mobile-page.html
    ├── preload/
    │   ├── index.js          # contextBridge preload（930 行，Wakaru 还原）
    │   ├── orphan-backstop.js
    │   └── capture-host.js
    └── renderer/
        ├── index.html
        ├── capture-host.html
        └── assets/
            ├── app.js        # 渲染层入口（68,415 行，Wakaru 从 index-Cx11ha55.js 还原）
            ├── chunk_*.js    # 19 个恢复出的渲染层模块
            └── ...           # 原项目的懒加载 chunk（pdf / mammoth / docx / opus 等）与 CSS
```

## 恢复过程

1. **REA 静态分析**
   - 使用 `reverse-engineer-anything` skill（REA 6.5.0 CLI）对 `app/` 执行 `analyze-javascript-application`，建立主进程 / preload / 渲染层的模块与 IPC 清单（分析结果只作重建依据，不入库）。
   - 由于本机没有连接 REA MCP 工具，按 skill 的 CLI fallback 执行；`recover-javascript-sources` 在 macOS 上因 REA 要求 Linux x64 版 Wakaru 而未直接可用，因此改用 Wakaru 官方 darwin-arm64 1.20.0 对其恢复引擎做等价调用。
2. **Wakaru 模块化**
   - 主进程：`app/out/main/index.js` → `--unpack --formatter --level minimal`，得到 ESM 模块入口 + 161 个 `chunk_*.js`。
   - preload：还原为 930 行 ESM preload。
   - 渲染层：`out/renderer/assets/index-Cx11ha55.js` → 19 个 `chunk_*.js` + 入口 `app.js`，并补齐 7 个动态导入的原懒加载 chunk。
   - 注意：Wakaru 的 `standard` 级别会把部分 `React.createElement` 误改写为带未定义占位的 JSX，导致语法错误；`minimal` 级别输出通过 `node --check` 且保留原语义。
3. **标准工程化**
   - 主进程与 preload 由 `scripts/build.mjs` 用 esbuild 重新打包为 CJS；`src/main/workers/*`、`src/main/pages/*`、`src/preload/{capture-host,orphan-backstop}.js` 与渲染层保持独立文件，输出到 `dist/`。
   - `index.html` 的入口脚本由 `./assets/index-Cx11ha55.js` 改为 `./assets/app.js`，其余资源保持原 Vite 产物路径。

## 构建

要求 Node 22+。

```bash
npm install
npm run build      # 生成 dist/main、dist/preload、dist/renderer
npm start          # 构建并用 Electron 40.10.3 启动（需要 npm install 完成）
```

如果本地没有安装 `esbuild`，`scripts/build.mjs` 会自动回退到 `npx -y esbuild@0.25.12`；也可以用 `ESBUILD_BINARY_PATH` 指定已有的 esbuild 可执行文件。

## 验证记录

恢复后的 `dist/` 已按原版打包方式装入 Electron 40.10.3 应用外壳（复用官方 0.3.64 的 `node_modules`、Electron 运行时与 `Resources` 原生资源），并实际启动验证：

- 窗口标题 `HireMe AI - 面试助手` 正常加载，无登录页，无积分 / 检查更新 / 语音播报残留；
- 「高级设置 → 模型与解题 → 自定义 API」卡片可见；
- 本地存储与本地语音识别状态正常（`本地语音识别（始终开启）已就绪`）；
- 用本地模拟的 OpenAI 兼容接口验证：`customApi.test` 连接成功，`hotwords:expand` 实际请求该接口并返回 `SCADA / MES / K8s / PLC / Modbus`；
- 主进程日志、preload、渲染层 DOM 均未出现异常。

## 说明与限制

- 这是**恢复出的可维护工程**，不是原始 TypeScript/TSX 开发仓库：原始 source map、类型定义、注释与原始组件文件名已不可恢复。
- 变量名仍可能保留 `_0x…` 或单字母短名；主进程已按作用域拆分为 161 个模块，渲染层入口仍是一个较大的 Vite 单包，尚未还原成原始 React 组件树。
- 完整的系统音频采集、声纹、本地 ASR 依赖官方 0.3.64 应用包内的原生资源（`contents/Resources/audiotee`、`speaker/` 模型、`node_modules` 中的原生模块等）；`npm start` 的纯开发模式只适合改 UI 与业务逻辑，要得到完整可分发版本请把 `dist/` 作为 `app.asar` 内容放回官方 0.3.64 应用外壳，并按根目录 README 重算 `ElectronAsarIntegrity` 后签名。
- 本目录只包含本地版代码与恢复产物，不包含原 `.app`、`node_modules`、DMG 或 Apple 签名材料。
