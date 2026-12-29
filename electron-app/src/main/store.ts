import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_SETTINGS,
  type AppSettings,
  type DeepPartial,
  type SessionRecord,
} from "../shared/types";

interface PersistedData {
  version: 1;
  settings: AppSettings;
  sessions: SessionRecord[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeSettings(base: AppSettings, patch: unknown): AppSettings {
  if (!isRecord(patch)) {
    return structuredClone(base);
  }
  const result = structuredClone(base) as unknown as Record<string, unknown>;
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) {
      continue;
    }
    const current = result[key];
    if (isRecord(current) && isRecord(value)) {
      result[key] = mergeObject(current, value);
    } else {
      result[key] = structuredClone(value);
    }
  }
  return result as unknown as AppSettings;
}

function mergeObject(
  base: Record<string, unknown>,
  patch: Record<string, unknown>,
): Record<string, unknown> {
  const result: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) {
      continue;
    }
    const current = result[key];
    if (isRecord(current) && isRecord(value)) {
      result[key] = mergeObject(current, value);
    } else {
      result[key] = structuredClone(value);
    }
  }
  return result;
}

export class LocalStore {
  private readonly filePath: string;
  private data: PersistedData;

  constructor(userDataDir: string) {
    this.filePath = path.join(userDataDir, "hireme-local.json");
    this.data = this.read();
  }

  get settings(): AppSettings {
    return this.data.settings;
  }

  get sessions(): SessionRecord[] {
    return this.data.sessions;
  }

  updateSettings(patch: DeepPartial<AppSettings>): AppSettings {
    this.data.settings = mergeSettings(this.data.settings, patch);
    this.write();
    return this.data.settings;
  }

  addSession(session: SessionRecord): void {
    const existingIndex = this.data.sessions.findIndex((item) => item.id === session.id);
    if (existingIndex >= 0) {
      this.data.sessions[existingIndex] = session;
    } else {
      this.data.sessions.unshift(session);
    }
    this.data.sessions = this.data.sessions.slice(0, 100);
    this.write();
  }

  deleteSession(id: string): void {
    this.data.sessions = this.data.sessions.filter((item) => item.id !== id);
    this.write();
  }

  clearSessions(): void {
    this.data.sessions = [];
    this.write();
  }

  private read(): PersistedData {
    try {
      if (fs.existsSync(this.filePath)) {
        const raw = JSON.parse(fs.readFileSync(this.filePath, "utf8")) as Partial<PersistedData>;
        return {
          version: 1,
          settings: mergeSettings(DEFAULT_SETTINGS, raw.settings),
          sessions: Array.isArray(raw.sessions) ? raw.sessions : [],
        };
      }
    } catch (error) {
      console.warn("[store] 读取本地数据失败，使用默认设置：", error);
    }
    return {
      version: 1,
      settings: structuredClone(DEFAULT_SETTINGS),
      sessions: [],
    };
  }

  private write(): void {
    try {
      const directory = path.dirname(this.filePath);
      fs.mkdirSync(directory, { recursive: true });
      const tempPath = `${this.filePath}.tmp`;
      fs.writeFileSync(tempPath, JSON.stringify(this.data, null, 2), {
        encoding: "utf8",
        mode: 0o600,
      });
      fs.renameSync(tempPath, this.filePath);
    } catch (error) {
      console.error("[store] 写入本地数据失败：", error);
    }
  }
}
