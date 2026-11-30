export const FORTY_DAYS_MS = 40 * 24 * 60 * 60 * 1000;
export const STORAGE_TARGET_KEY = 'craffty_launch_target_ts_v2';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  progressPercent: number;
}

/**
 * Resolves a stable target timestamp (40 days from first visit by default).
 * Supports an optional query override (?days=N) for deterministic verification.
 */
export function resolveLaunchTarget(
  storedValue: string | null,
  nowMs: number,
  overrideDays?: number | null
): number {
  if (typeof overrideDays === 'number' && Number.isFinite(overrideDays) && overrideDays >= 0) {
    return nowMs + Math.round(overrideDays * 24 * 60 * 60 * 1000);
  }

  if (storedValue !== null) {
    const parsed = Number(storedValue);
    if (Number.isFinite(parsed) && parsed > nowMs - FORTY_DAYS_MS) {
      return parsed;
    }
  }

  return nowMs + FORTY_DAYS_MS;
}

/**
 * Computes remaining days, hours, minutes, seconds, and window completion percentage.
 */
export function computeRemainingParts(
  targetMs: number,
  nowMs: number,
  windowDurationMs: number = FORTY_DAYS_MS
): CountdownParts {
  const diff = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const elapsed = Math.max(0, windowDurationMs - diff);
  const rawProgress = windowDurationMs > 0 ? (elapsed / windowDurationMs) * 100 : 100;
  const progressPercent = Math.min(100, Math.max(0, Number(rawProgress.toFixed(2))));

  return {
    days,
    hours,
    minutes,
    seconds,
    progressPercent,
  };
}

export function formatPad2(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}
