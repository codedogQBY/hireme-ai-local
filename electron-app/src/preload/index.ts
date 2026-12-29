import { contextBridge, ipcRenderer } from "electron";
import { IPC } from "../shared/ipc";
import type {
  AppSettings,
  CustomApiConfig,
  DeepPartial,
  HiremeBridge,
  OverlayRuntimeState,
  OverlaySettings,
  PublicState,
  SessionMode,
  ToastMessage,
} from "../shared/types";

function subscribe<T>(channel: string, listener: (payload: T) => void): () => void {
  const wrapped = (_event: unknown, payload: T) => listener(payload);
  ipcRenderer.on(channel, wrapped as never);
  return () => ipcRenderer.removeListener(channel, wrapped as never);
}

const bridge: HiremeBridge = {
  getState: () => ipcRenderer.invoke(IPC.getState) as Promise<PublicState>,
  getOverlayState: () =>
    ipcRenderer.invoke(IPC.getOverlayState) as Promise<OverlayRuntimeState>,
  saveSettings: (patch: DeepPartial<AppSettings>) =>
    ipcRenderer.invoke(IPC.saveSettings, patch) as Promise<PublicState>,
  startSession: (mode: SessionMode) =>
    ipcRenderer.invoke(IPC.startSession, mode) as Promise<{
      ok: boolean;
      error?: string;
    }>,
  stopSession: () => ipcRenderer.invoke(IPC.stopSession) as Promise<PublicState>,
  ask: (question: string) =>
    ipcRenderer.invoke(IPC.ask, question) as Promise<{
      ok: boolean;
      error?: string;
    }>,
  askLatest: () =>
    ipcRenderer.invoke(IPC.askLatest) as Promise<{
      ok: boolean;
      error?: string;
    }>,
  solveScreenshot: (prompt?: string) =>
    ipcRenderer.invoke(IPC.solveScreenshot, prompt) as Promise<{
      ok: boolean;
      error?: string;
    }>,
  cancelAnswer: () => ipcRenderer.invoke(IPC.cancelAnswer) as Promise<void>,
  testCustomApi: (config: CustomApiConfig) =>
    ipcRenderer.invoke(IPC.testCustomApi, config) as Promise<{
      ok: boolean;
      message: string;
    }>,
  expandHotwords: () =>
    ipcRenderer.invoke(IPC.expandHotwords) as Promise<{
      ok: boolean;
      terms?: string[];
      error?: string;
    }>,
  splitResume: () =>
    ipcRenderer.invoke(IPC.splitResume) as Promise<{
      ok: boolean;
      text?: string;
      error?: string;
    }>,
  importResumeFile: () =>
    ipcRenderer.invoke(IPC.importResumeFile) as Promise<{
      ok: boolean;
      text?: string;
      fileName?: string;
      error?: string;
    }>,
  deleteSession: (id: string) =>
    ipcRenderer.invoke(IPC.deleteSession, id) as Promise<PublicState>,
  clearHistory: () =>
    ipcRenderer.invoke(IPC.clearHistory) as Promise<PublicState>,
  showOverlay: () => ipcRenderer.invoke(IPC.showOverlay) as Promise<void>,
  hideOverlay: () => ipcRenderer.invoke(IPC.hideOverlay) as Promise<void>,
  toggleOverlay: () => ipcRenderer.invoke(IPC.toggleOverlay) as Promise<void>,
  setClickThrough: (enabled: boolean) =>
    ipcRenderer.invoke(IPC.setClickThrough, enabled) as Promise<void>,
  updateOverlaySettings: (patch: Partial<OverlaySettings>) =>
    ipcRenderer.invoke(IPC.updateOverlaySettings, patch) as Promise<void>,
  testLocalAsr: () =>
    ipcRenderer.invoke(IPC.testLocalAsr) as Promise<{
      ok: boolean;
      message: string;
    }>,
  downloadAsrModel: () =>
    ipcRenderer.invoke(IPC.downloadAsrModel) as Promise<{
      ok: boolean;
      error?: string;
    }>,
  copyText: (text: string) =>
    ipcRenderer.invoke(IPC.clipboardWrite, text) as Promise<void>,
  onState: (listener: (state: PublicState) => void) =>
    subscribe(IPC.eventState, listener),
  onOverlayState: (listener: (state: OverlayRuntimeState) => void) =>
    subscribe(IPC.eventOverlayState, listener),
  onToast: (listener: (toast: ToastMessage) => void) =>
    subscribe(IPC.eventToast, listener),
};

contextBridge.exposeInMainWorld("hireme", bridge);
