export const LIVENESS_ANSWERS = {
  WINDOW_MS: 60000,
  MIN: 3,
  MAX: 32,
  CEIL_MS: 3000,
  FRAMES_MAX: 64,
  STEP_MARGIN: 0.5,
  HEALTHY_MAX_MS: 2500,
  LEVELS_MAX: 61,
};
export const ALIGN_MIN_ANCHORED = 4;
export const OWED_RUN_TOKENS = 3;
export const COVERAGE_KEEP_MS = 120000;
export const COVERAGE_MAX = 2048;
export const CLOUD_SEGS_MAX = 32;
export const TIMELINE_MAX = 1024;
export const SAMPLES_PER_MS$3 = 16;
export const LAG_SAMPLES = 5;
export const LAG_ONSET_MAX_MS = 3000;
export const LAG_CEIL_MS = LAG_ONSET_MAX_MS;
export const STOP_SAMPLES = 5;
export const STOP_WINDOW_MS = 60000;
export const RETURN_ANSWER_MAX_MS = LIVENESS_ANSWERS.HEALTHY_MAX_MS;
export const RUN_ONSET_SOFT_MS = 250;
export const CLOSED_RUNS_MAX = 32;
export const LINE_START_MIN_MS = 300;
export const FIRST_TOKEN_ERR_MS = 400;
export const RUN_CHUNKS_MAX = 256;
export const STALL_REVERT_MS = 1000;
export const VOICED_LOG_MS = 120000;
