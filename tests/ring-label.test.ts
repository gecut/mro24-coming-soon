import assert from "node:assert/strict";
import { test } from "node:test";
import { getRingLabel } from "../src/lib/ring-label.ts";

test("counts in days, then hours, then minutes, and never shows zero", () => {
  const label = (days: number, hours: number, minutes: number) =>
    getRingLabel({ days, hours, minutes });
  assert.deepEqual(label(10, 18, 0), { value: 10, label: "روز مانده" });
  assert.deepEqual(label(0, 23, 59), { value: 23, label: "ساعت مانده" });
  assert.deepEqual(label(0, 0, 40), { value: 40, label: "دقیقه مانده" });
  assert.deepEqual(label(0, 0, 0), { value: 1, label: "دقیقه مانده" });
});
