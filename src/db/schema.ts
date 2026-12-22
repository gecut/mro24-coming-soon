import { bigint, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

export const subscribers = pgTable("coming_soon_subscribers", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  /** Canonical form: 09xxxxxxxxx */
  phone: varchar({ length: 11 }).notNull().unique(),
  /** Submitting the form is the consent to one "site is ready" SMS. */
  consentedAt: timestamp("consented_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  notifiedAt: timestamp("notified_at", { withTimezone: true }),
});
