import type { HiremeBridge } from "../shared/types";

declare global {
  interface Window {
    hireme: HiremeBridge;
  }
}

export {};
