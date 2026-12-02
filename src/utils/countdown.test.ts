import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LAUNCH_TARGET_MS,
  LAUNCH_WINDOW_MS,
  computeRemainingParts,
  formatPad2,
  resolveLaunchTarget,
} from './countdown';

test('resolveLaunchTarget always returns the fixed launch timestamp regardless of visit time', () => {
  const t1 = Date.UTC(2026, 11, 2, 11, 23, 0);
  const t2 = Date.UTC(2026, 11, 10, 8, 0, 0);
  assert.equal(resolveLaunchTarget(t1), LAUNCH_TARGET_MS);
  assert.equal(resolveLaunchTarget(t2), LAUNCH_TARGET_MS);
});

test('resolveLaunchTarget allows explicit numeric days override for testing', () => {
  const now = Date.UTC(2026, 11, 2, 11, 23, 0);
  assert.equal(resolveLaunchTarget(now, 10), now + 10 * 24 * 60 * 60 * 1000);
  assert.equal(resolveLaunchTarget(now, null), LAUNCH_TARGET_MS);
});

test('computeRemainingParts shows 34 days left at Dec 2, 2026 and ticks down monotonically', () => {
  const dec2 = Date.UTC(2026, 11, 2, 11, 24, 0);
  const partsDec2 = computeRemainingParts(LAUNCH_TARGET_MS, dec2);
  assert.equal(partsDec2.days, 34);
  assert.equal(partsDec2.hours, 12);
  assert.equal(partsDec2.minutes, 36);
  assert.equal(partsDec2.seconds, 0);
  assert.ok(partsDec2.progressPercent > 0 && partsDec2.progressPercent < 100);

  const dec3 = Date.UTC(2026, 11, 3, 11, 24, 0);
  const partsDec3 = computeRemainingParts(LAUNCH_TARGET_MS, dec3);
  assert.equal(partsDec3.days, 33);
});

test('computeRemainingParts handles full window and clamps expired timers to zero', () => {
  const now = 1_700_000_000_000;
  const full = computeRemainingParts(now + LAUNCH_WINDOW_MS, now);
  assert.deepEqual(
    { d: full.days, h: full.hours, m: full.minutes, s: full.seconds },
    { d: 40, h: 0, m: 0, s: 0 }
  );
  assert.equal(full.progressPercent, 0);

  const expired = computeRemainingParts(now - 5000, now);
  assert.deepEqual(
    { d: expired.days, h: expired.hours, m: expired.minutes, s: expired.seconds },
    { d: 0, h: 0, m: 0, s: 0 }
  );
  assert.equal(expired.progressPercent, 100);
});

test('formatPad2 pads single digits cleanly', () => {
  assert.equal(formatPad2(0), '00');
  assert.equal(formatPad2(7), '07');
  assert.equal(formatPad2(34), '34');
});
