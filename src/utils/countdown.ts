export const LAUNCH_WINDOW_MS = 40 * 24 * 60 * 60 * 1000;
// Fixed UTC launch timestamp (Jan 6, 2027 00:00:00 UTC) so the countdown
// persists identically across reloads, browsers, and sessions without resetting.
export const LAUNCH_TARGET_MS = Date.UTC(2027, 0, 6, 0, 0, 0);

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  progressPercent: number;
}

/**
 * Returns the fixed UTC launch timestamp, or an optional ?days=N override for testing.
 */
export function resolveLaunchTarget(
  nowMs: number,
  overrideDays?: number | null
): number {
  if (typeof overrideDays === 'number' && Number.isFinite(overrideDays) && overrideDays >= 0) {
    return nowMs + Math.round(overrideDays * 24 * 60 * 60 * 1000);
  }

  return LAUNCH_TARGET_MS;
}

/**
 * Computes remaining days, hours, minutes, seconds, and window completion percentage.
 */
export function computeRemainingParts(
  targetMs: number,
  nowMs: number,
  windowDurationMs: number = LAUNCH_WINDOW_MS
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
