export const CHUNK_RE = /^(\d{6})\.pcm$/;
const RING_ID_RE = /^[A-Za-z0-9_-]{1,80}$/;
export function isRingId(_0x5b6009) {
  return RING_ID_RE.test(_0x5b6009);
}
export const CORRECTION_LIMITS = {
  PRE_ROLL_MS: 1200,
  POST_ROLL_MS: 300,
  MAX_SLICE_MS: 30000,
  CUT_WAIT_MS: 3000,
  MAX_ITEMS: 200,
  MAX_BYTES: 52428800,
  MAX_AGE_MS: 86400000,
  REQUEST_TIMEOUT_MS: 20000,
  BACKOFF_MIN_MS: 1000,
  BACKOFF_MAX_MS: 60000,
  RETRY_AFTER_MAX_MS: 600000,
  MAX_SERVER_ERRORS: 5,
  DONE_IDS: 2000,
  RTT_SAMPLES: 200,
};
export const SAMPLES_PER_MS$1 = 16;
export const ID_RE = /^[A-Za-z0-9_-]{1,80}$/;
