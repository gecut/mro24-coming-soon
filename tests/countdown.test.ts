import assert from "node:assert/strict";
import { test } from "node:test";
import { getCountdown } from "../src/lib/countdown.ts";

const start = Date.parse("2026-12-22T10:00:00+03:30");
const target = Date.parse("2027-01-02T10:00:00+03:30");

test("the ring has 11 day segments", () => {
  assert.equal(getCountdown(start, start, target).segments.length, 11);
});

test("on the first afternoon ten full days remain and segment one is filling", () => {
  const now = Date.parse("2026-12-22T16:00:00+03:30");
  const c = getCountdown(now, start, target);
  assert.deepEqual([c.days, c.hours, c.minutes, c.seconds], [10, 18, 0, 0]);
  assert.equal(c.segments[0], 0.25);
  assert.equal(c.segments[1], 0);
});

test("the last second is 1, not 0", () => {
  const c = getCountdown(target - 400, start, target);
  assert.equal(c.isOver, false);
  assert.equal(c.seconds, 1);
});

test("at and after the target it is over, full and never negative", () => {
  for (const now of [target, target + 5_000_000]) {
    const c = getCountdown(now, start, target);
    assert.equal(c.isOver, true);
    assert.deepEqual([c.days, c.hours, c.minutes, c.seconds], [0, 0, 0, 0]);
    assert.ok(c.segments.every((s) => s === 1));
  }
});
