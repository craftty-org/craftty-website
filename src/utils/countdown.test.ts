import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FORTY_DAYS_MS,
  computeRemainingParts,
  formatPad2,
  resolveLaunchTarget,
} from './countdown';

test('resolveLaunchTarget initializes 40 days ahead when storage is empty', () => {
  const now = 1_700_000_000_000;
  assert.equal(resolveLaunchTarget(null, now), now + FORTY_DAYS_MS);
});

test('resolveLaunchTarget preserves valid stored timestamp across reloads', () => {
  const now = 1_700_000_000_000;
  const storedTarget = now + 12 * 24 * 60 * 60 * 1000;
  assert.equal(resolveLaunchTarget(String(storedTarget), now), storedTarget);
});

test('resolveLaunchTarget rejects corrupt stored values and resets to 40 days', () => {
  const now = 1_700_000_000_000;
  assert.equal(resolveLaunchTarget('invalid-ts', now), now + FORTY_DAYS_MS);
});

test('computeRemainingParts splits 40 days accurately', () => {
  const now = 1_700_000_000_000;
  const target = now + FORTY_DAYS_MS;
  const parts = computeRemainingParts(target, now);
  assert.equal(parts.days, 40);
  assert.equal(parts.hours, 0);
  assert.equal(parts.minutes, 0);
  assert.equal(parts.seconds, 0);
  assert.equal(parts.progressPercent, 0);
});

test('computeRemainingParts handles mid-countdown and clamps expired timers to zero', () => {
  const now = 1_700_000_000_000;
  const target = now + (5 * 86400 + 3 * 3600 + 42 * 60 + 9) * 1000;
  const mid = computeRemainingParts(target, now);
  assert.deepEqual(
    { d: mid.days, h: mid.hours, m: mid.minutes, s: mid.seconds },
    { d: 5, h: 3, m: 42, s: 9 }
  );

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
  assert.equal(formatPad2(40), '40');
});
