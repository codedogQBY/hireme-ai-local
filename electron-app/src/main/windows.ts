import { BrowserWindow, screen } from "electron";
import path from "node:path";
import type { OverlaySettings } from "../shared/types";

interface WindowManagerOptions {
  preloadPath: string;
  rendererDir: string;
  onOverlayBoundsChanged?: (bounds: Partial<OverlaySettings>) => void;
  onOverlayVisibilityChanged?: (visible: boolean) => void;
}

export class WindowManager {
  mainWindow: BrowserWindow | null = null;
  overlayWindow: BrowserWindow | null = null;
  private readonly options: WindowManagerOptions;
  private overlayReady = false;
  private shouldShowOverlay = false;
  private boundsTimer: NodeJS.Timeout | null = null;
  isQuitting = false;

  constructor(options: WindowManagerOptions) {
    this.options = options;
  }

  get overlayVisible(): boolean {
    return this.overlayWindow?.isVisible() ?? false;
  }

  createMainWindow(): BrowserWindow {
    if (this.mainWindow && !this.mainWindow.isDestroyed()) {
      return this.mainWindow;
    }
    const window = new BrowserWindow({
      width: 1280,
      height: 840,
      minWidth: 980,
      minHeight: 680,
      title: "HireMe AI Local",
      backgroundColor: "#0b0f17",
      show: false,
      webPreferences: {
        preload: this.options.preloadPath,
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: false,
      },
    });
    this.mainWindow = window;
    window.once("ready-to-show", () => window.show());
    window.on("closed", () => {
      if (this.mainWindow === window) {
        this.mainWindow = null;
      }
    });
    if (process.env.HIREME_DEVTOOLS === "1") {
      window.webContents.openDevTools({ mode: "detach" });
    }
    void window.loadFile(path.join(this.options.rendererDir, "index.html"));
    return window;
  }

  ensureOverlayWindow(settings: OverlaySettings): BrowserWindow {
    if (this.overlayWindow && !this.overlayWindow.isDestroyed()) {
      return this.overlayWindow;
    }
    const bounds = this.initialOverlayBounds(settings);
    const window = new BrowserWindow({
      ...bounds,
      minWidth: 520,
      minHeight: 260,
      frame: false,
      transparent: true,
      resizable: true,
      movable: true,
      minimizable: false,
      maximizable: false,
      fullscreenable: false,
      skipTaskbar: true,
      alwaysOnTop: true,
      hasShadow: false,
      backgroundColor: "#00000000",
      show: false,
      webPreferences: {
        preload: this.options.preloadPath,
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: false,
      },
    });
    this.overlayWindow = window;
    this.overlayReady = false;
    window.setAlwaysOnTop(true, "floating");
    if (process.platform === "darwin") {
      window.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    }
    window.on("ready-to-show", () => {
      this.overlayReady = true;
      this.applyOverlaySettings(settings);
      if (this.shouldShowOverlay) {
        window.showInactive();
      }
    });
    window.on("close", (event) => {
      if (!this.isQuitting) {
        event.preventDefault();
        window.hide();
        this.options.onOverlayVisibilityChanged?.(false);
      }
    });
    window.on("closed", () => {
      if (this.overlayWindow === window) {
        this.overlayWindow = null;
        this.overlayReady = false;
      }
    });
    const scheduleBounds = () => {
      if (this.boundsTimer) {
        clearTimeout(this.boundsTimer);
      }
      this.boundsTimer = setTimeout(() => {
        if (!window.isDestroyed()) {
          const next = window.getBounds();
          this.options.onOverlayBoundsChanged?.({
            x: next.x,
            y: next.y,
            width: next.width,
            height: next.height,
          });
        }
      }, 350);
    };
    window.on("move", scheduleBounds);
    window.on("resize", scheduleBounds);
    void window.loadFile(path.join(this.options.rendererDir, "overlay.html"));
    return window;
  }

  applyOverlaySettings(settings: OverlaySettings): void {
    const window = this.overlayWindow;
    if (!window || window.isDestroyed()) {
      return;
    }
    window.setOpacity(Math.min(1, Math.max(0.25, settings.opacity)));
    window.setIgnoreMouseEvents(settings.clickThrough, { forward: true });
    if (this.overlayReady) {
      const current = window.getBounds();
      const next = {
        x: settings.x ?? current.x,
        y: settings.y ?? current.y,
        width: settings.width,
        height: settings.height,
      };
      if (
        Math.abs(current.x - next.x) > 2 ||
        Math.abs(current.y - next.y) > 2 ||
        Math.abs(current.width - next.width) > 2 ||
        Math.abs(current.height - next.height) > 2
      ) {
        window.setBounds(next);
      }
    }
  }

  showOverlay(settings: OverlaySettings): void {
    const window = this.ensureOverlayWindow(settings);
    this.shouldShowOverlay = true;
    window.setAlwaysOnTop(true, "floating");
    if (window.isVisible()) {
      window.showInactive();
    }
  }

  hideOverlay(): void {
    this.shouldShowOverlay = false;
    if (this.overlayWindow && !this.overlayWindow.isDestroyed()) {
      this.overlayWindow.hide();
    }
  }

  toggleOverlay(settings: OverlaySettings): boolean {
    if (this.overlayVisible) {
      this.hideOverlay();
      return false;
    }
    this.showOverlay(settings);
    return true;
  }

  broadcast(channel: string, payload: unknown): void {
    for (const window of [this.mainWindow, this.overlayWindow]) {
      if (window && !window.isDestroyed()) {
        window.webContents.send(channel, payload);
      }
    }
  }

  private initialOverlayBounds(settings: OverlaySettings): {
    x?: number;
    y?: number;
    width: number;
    height: number;
  } {
    const area = screen.getPrimaryDisplay().workArea;
    const width = Math.min(Math.max(520, settings.width), area.width);
    const height = Math.min(Math.max(260, settings.height), area.height);
    const fallbackX = Math.round(area.x + (area.width - width) / 2);
    const fallbackY = Math.round(area.y + 48);
    const x = settings.x ?? fallbackX;
    const y = settings.y ?? fallbackY;
    return {
      x: Math.min(Math.max(area.x, x), area.x + area.width - width),
      y: Math.min(Math.max(area.y, y), area.y + area.height - height),
      width,
      height,
    };
  }
}
