import {
  app,
  BrowserWindow,
  clipboard,
  globalShortcut,
  ipcMain,
} from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { IPC } from "../shared/ipc";
import type { AppSettings, DeepPartial, OverlaySettings, SessionMode } from "../shared/types";
import { AppController } from "./controller";
import { LocalStore } from "./store";
import { WindowManager } from "./windows";

const currentDir = path.dirname(fileURLToPath(import.meta.url));

app.setName("HireMe AI Local");
const userDataDir = path.join(app.getPath("appData"), "HireMe AI Local");
app.setPath("userData", userDataDir);

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
}

let store: LocalStore | null = null;
let windows: WindowManager | null = null;
let controller: AppController | null = null;

function registerIpc(): void {
  if (!controller) {
    return;
  }
  const ctrl = controller;
  ipcMain.handle(IPC.getState, () => ctrl.getState());
  ipcMain.handle(IPC.getOverlayState, () => ctrl.getOverlayState());
  ipcMain.handle(
    IPC.saveSettings,
    (_event, patch: DeepPartial<AppSettings>) => ctrl.saveSettings(patch),
  );
  ipcMain.handle(IPC.startSession, (_event, mode: SessionMode) =>
    ctrl.startSession(mode),
  );
  ipcMain.handle(IPC.stopSession, () => ctrl.stopSession());
  ipcMain.handle(IPC.ask, (_event, question: string) =>
    ctrl.ask(question, "manual"),
  );
  ipcMain.handle(IPC.askLatest, () => ctrl.askLatest());
  ipcMain.handle(IPC.solveScreenshot, (_event, prompt?: string) =>
    ctrl.solveScreenshot(prompt ?? ""),
  );
  ipcMain.handle(IPC.cancelAnswer, () => ctrl.cancelAnswer());
  ipcMain.handle(IPC.testCustomApi, (_event, config: AppSettings["customApi"]) =>
    ctrl.testCustomApi(config),
  );
  ipcMain.handle(IPC.expandHotwords, () => ctrl.expandHotwords());
  ipcMain.handle(IPC.splitResume, () => ctrl.splitResume());
  ipcMain.handle(IPC.importResumeFile, () => ctrl.importResume());
  ipcMain.handle(IPC.deleteSession, (_event, id: string) =>
    ctrl.deleteSession(id),
  );
  ipcMain.handle(IPC.clearHistory, () => ctrl.clearHistory());
  ipcMain.handle(IPC.showOverlay, () => ctrl.showOverlay());
  ipcMain.handle(IPC.hideOverlay, () => ctrl.hideOverlay());
  ipcMain.handle(IPC.toggleOverlay, () => ctrl.toggleOverlay());
  ipcMain.handle(IPC.setClickThrough, (_event, enabled: boolean) =>
    ctrl.setClickThrough(enabled === true),
  );
  ipcMain.handle(
    IPC.updateOverlaySettings,
    (_event, patch: Partial<OverlaySettings>) =>
      ctrl.updateOverlaySettings(patch),
  );
  ipcMain.handle(IPC.testLocalAsr, () => ctrl.testLocalAsr());
  ipcMain.handle(IPC.downloadAsrModel, () => ctrl.downloadAsrModel());
  ipcMain.handle(IPC.clipboardWrite, (_event, text: string) => {
    clipboard.writeText(String(text ?? ""));
  });
}

function registerShortcuts(settings: AppSettings): void {
  if (!controller) {
    return;
  }
  const ctrl = controller;
  const bind = (accelerator: string, handler: () => void, label: string) => {
    if (!accelerator) {
      return;
    }
    try {
      const ok = globalShortcut.register(accelerator, handler);
      if (!ok) {
        console.warn(`[shortcut] 注册失败（可能被占用）：${label} ${accelerator}`);
      }
    } catch (error) {
      console.warn(`[shortcut] 注册异常：${label} ${accelerator}`, error);
    }
  };
  bind(settings.shortcuts.toggleOverlay, () => ctrl.toggleOverlay(), "显示/隐藏浮窗");
  bind(settings.shortcuts.answerNow, () => ctrl.handleOverlayShortcut("answer"), "立即回答");
  bind(settings.shortcuts.screenshot, () => ctrl.handleOverlayShortcut("screenshot"), "截图解题");
  bind(
    settings.shortcuts.toggleClickThrough,
    () => ctrl.handleOverlayShortcut("click-through"),
    "切换点击穿透",
  );
  bind(settings.shortcuts.endSession, () => void ctrl.stopSession(), "结束面试");
}

app.on("second-instance", () => {
  const mainWindow = windows?.mainWindow;
  if (mainWindow) {
    if (mainWindow.isMinimized()) {
      mainWindow.restore();
    }
    mainWindow.show();
    mainWindow.focus();
  }
});

app.whenReady().then(() => {
  store = new LocalStore(userDataDir);
  const preloadPath = path.join(currentDir, "..", "preload", "index.cjs");
  const rendererDir = path.join(currentDir, "..", "renderer");
  let controllerRef: AppController | null = null;
  const manager = new WindowManager({
    preloadPath,
    rendererDir,
    onOverlayBoundsChanged: (bounds) => controllerRef?.handleOverlayBounds(bounds),
    onOverlayVisibilityChanged: () =>
      controllerRef?.handleOverlayVisibilityChanged(),
  });
  windows = manager;
  const appController = new AppController(
    store,
    manager,
    userDataDir,
    app.getVersion(),
  );
  controller = appController;
  controllerRef = appController;
  registerIpc();
  registerShortcuts(store.settings);
  manager.createMainWindow();

  app.on("activate", () => {
    if (!manager.mainWindow || manager.mainWindow.isDestroyed()) {
      manager.createMainWindow();
    } else {
      manager.mainWindow?.show();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("before-quit", () => {
  if (windows) {
    windows.isQuitting = true;
  }
  controller?.shutdown();
  globalShortcut.unregisterAll();
});
