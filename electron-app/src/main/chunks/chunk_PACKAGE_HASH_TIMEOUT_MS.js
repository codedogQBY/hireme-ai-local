import { electron } from "./chunk_electron.js";
const PACKAGE_HASH_TIMEOUT_MS = 5000;
export const electronDeps = () => ({
  packaged: electron.app.isPackaged,
  mas: !!process.mas,
  appPath: electron.app.getAppPath(),
  resourcesPath: process.resourcesPath,
  timeoutMs: PACKAGE_HASH_TIMEOUT_MS,
});
