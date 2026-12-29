import { useCallback, useEffect, useRef, useState } from "react";
import type {
  AppSettings,
  DeepPartial,
  PublicState,
  ToastMessage,
} from "../../shared/types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function applyPatch<T>(base: T, patch: unknown): T {
  if (!isRecord(base) || !isRecord(patch)) {
    return patch as T;
  }
  const result: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) {
      continue;
    }
    const current = result[key];
    if (isRecord(current) && isRecord(value)) {
      result[key] = applyPatch(current, value);
    } else {
      result[key] = value;
    }
  }
  return result as T;
}

function mergePatch(
  base: DeepPartial<AppSettings>,
  patch: DeepPartial<AppSettings>,
): DeepPartial<AppSettings> {
  return applyPatch(base, patch) as DeepPartial<AppSettings>;
}

export function useAppState() {
  const [state, setState] = useState<PublicState | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const pendingPatch = useRef<DeepPartial<AppSettings>>({});
  const saveTimer = useRef<number | null>(null);

  useEffect(() => {
    let alive = true;
    window.hireme.getState().then((initial) => {
      if (alive) {
        setState(initial);
      }
    });
    const unsubscribeState = window.hireme.onState((next) => {
      if (alive) {
        const pending = pendingPatch.current;
        setState(
          Object.keys(pending).length > 0
            ? { ...next, settings: applyPatch(next.settings, pending) }
            : next,
        );
      }
    });
    const unsubscribeToast = window.hireme.onToast((toast) => {
      if (!alive) {
        return;
      }
      setToasts((previous) => [...previous.slice(-3), toast]);
      window.setTimeout(() => {
        setToasts((previous) => previous.filter((item) => item.id !== toast.id));
      }, 4200);
    });
    return () => {
      alive = false;
      unsubscribeState();
      unsubscribeToast();
      if (saveTimer.current) {
        window.clearTimeout(saveTimer.current);
      }
    };
  }, []);

  const saveSettings = useCallback((patch: DeepPartial<AppSettings>) => {
    setState((previous) =>
      previous
        ? { ...previous, settings: applyPatch(previous.settings, patch) }
        : previous,
    );
    pendingPatch.current = mergePatch(pendingPatch.current, patch);
    if (saveTimer.current) {
      window.clearTimeout(saveTimer.current);
    }
    saveTimer.current = window.setTimeout(() => {
      const toSend = pendingPatch.current;
      pendingPatch.current = {};
      saveTimer.current = null;
      void window.hireme.saveSettings(toSend).catch((error: unknown) => {
        console.error("保存设置失败", error);
      });
    }, 240);
  }, []);

  const pushToast = useCallback(
    (type: ToastMessage["type"], message: string) => {
      const toast: ToastMessage = {
        id: `${Date.now()}-${Math.random()}`,
        type,
        message,
      };
      setToasts((previous) => [...previous.slice(-3), toast]);
      window.setTimeout(() => {
        setToasts((previous) => previous.filter((item) => item.id !== toast.id));
      }, 3800);
    },
    [],
  );

  return { state, setState, saveSettings, toasts, pushToast };
}
