import "server-only";
import { z } from "zod";

const isoWithOffset = z.iso
  .datetime({ offset: true })
  .transform((value) => Date.parse(value));

const schema = z
  .object({
    DATABASE_URL: z.url(),
    SITE_URL: z.url(),
    COUNTDOWN_START: isoWithOffset,
    LAUNCH_AT: isoWithOffset,
    /** Flip to "true" only after the real shop is reachable at SHOP_URL. */
    SITE_LIVE: z.enum(["true", "false"]).transform((v) => v === "true"),
    SHOP_URL: z.url(),
  })
  .refine((e) => e.LAUNCH_AT > e.COUNTDOWN_START, {
    message: "LAUNCH_AT must be after COUNTDOWN_START",
  });

export type Env = z.infer<typeof schema>;

let cached: Env | undefined;

/** Read lazily so that `next build` does not need runtime secrets. */
export function getEnv(): Env {
  cached ??= schema.parse(process.env);
  return cached;
}
