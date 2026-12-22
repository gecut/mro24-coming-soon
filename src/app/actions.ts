"use server";

import { headers } from "next/headers";
import { getDb } from "@/db";
import { subscribers } from "@/db/schema";
import { normalizeIranianMobile } from "@/lib/phone";
import { clientIp, createRateLimiter } from "@/lib/rate-limit";

export type SubscribeState =
  | { status: "idle"; value: string }
  | { status: "success" }
  | {
      status: "error";
      error: "empty" | "invalid" | "limited" | "failed";
      /** What the person typed, so the field keeps it. */
      value: string;
    };

// Loose on purpose: the store Wi-Fi and mobile carriers share one address.
const limiter = createRateLimiter({ limit: 30, windowMs: 10 * 60_000 });

export async function subscribe(
  _previous: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  // Only bots fill the hidden field. Pretend success and store nothing.
  if (formData.get("mro_hp")) return { status: "success" };

  const value = String(formData.get("phone") ?? "").slice(0, 40);
  const fail = (error: "empty" | "invalid" | "limited" | "failed") =>
    ({ status: "error", error, value }) as const;

  const ip = clientIp((await headers()).get("x-forwarded-for"));
  if (!limiter.allow(ip)) return fail("limited");
  if (!value.trim()) return fail("empty");
  const phone = normalizeIranianMobile(value);
  if (!phone) return fail("invalid");

  try {
    // A known number gets the same answer, so nobody can probe who signed up.
    await getDb().insert(subscribers).values({ phone }).onConflictDoNothing();
  } catch (error) {
    // The error message carries the query values, so log its code only.
    const cause = (error as { cause?: { code?: string } }).cause;
    console.error("Saving a subscriber failed.", cause?.code ?? "unknown");
    return fail("failed");
  }

  return { status: "success" };
}
