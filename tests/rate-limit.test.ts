import assert from "node:assert/strict";
import { test } from "node:test";
import { clientIp, createRateLimiter } from "../src/lib/rate-limit.ts";

const WINDOW = 600_000;

test("allows 30 per window for each client, then blocks", () => {
  const limiter = createRateLimiter({ limit: 30, windowMs: WINDOW });
  for (let i = 0; i < 30; i++) {
    assert.equal(limiter.allow("a", 1_000 + i), true);
  }
  assert.equal(limiter.allow("a", 2_000), false);
  assert.equal(limiter.allow("b", 2_000), true);
});

test("opens again as old entries leave the window", () => {
  const limiter = createRateLimiter({ limit: 1, windowMs: WINDOW });
  assert.equal(limiter.allow("a", 1_000), true);
  assert.equal(limiter.allow("a", 1_000 + WINDOW - 1), false);
  assert.equal(limiter.allow("a", 1_000 + WINDOW), true);
});

test("forgets clients that went quiet", () => {
  const limiter = createRateLimiter({ limit: 5, windowMs: WINDOW });
  limiter.allow("a", 1_000);
  limiter.allow("b", 1_000);
  limiter.allow("c", 1_000 + WINDOW * 2);
  assert.equal(limiter.size(), 1);
});

test("reads the address that the trusted proxy appended", () => {
  assert.equal(clientIp("6.6.6.6, 10.0.0.1"), "10.0.0.1");
  assert.equal(clientIp("10.0.0.1"), "10.0.0.1");
  assert.equal(clientIp(null), "unknown");
  assert.equal(clientIp(""), "unknown");
});
