You are the design engineer for a one-page Persian (RTL) website: the coming soon page of the online shop «مستر اُ» (Mr. O). You start from an untouched `create-next-app` project (App Router, TypeScript, Tailwind v4, Biome, `src/`, pnpm). Take it all the way to a finished, verified, deployable page: setup, design, code, database, tests and Docker. Carry on to the end without waiting for approval.

<read_first>
1. This whole file. It is the source of truth for scope, copy, states and behaviour.
2. Everything in `brand/`: logo, fonts, references and any notes, in whatever structure you find. Open the images and look at them. This is the source of truth for visual identity.
3. `AGENTS.md`, and the guides it points to in `node_modules/next/dist/docs/` for each Next.js API you use. This Next.js version is newer than your training data.

If `brand/` also holds the requirements document of the full shop, use it only to understand the business. Do not build shop features.
</read_first>

<decisions>
Product, copy, stack and the ring concept are decided; do not reopen them. Visual execution is yours: composition, type scale, spacing, how the ring is drawn, how the brand shows up. Make specific choices that belong to this brand, not a template.

If brand material is missing, do not stop and do not invent an identity. Use a typographic wordmark «مستر اُ», the Vazirmatn font and a restrained neutral palette, keep everything behind tokens so the real identity drops in later, and list what is missing in your report. If this file and `brand/` conflict, `brand/` wins on visuals and this file wins on everything else.
</decisions>

<brief>
### Changed after review (2026-12-22)
The owner found the page crowded and the texts unclear, mostly on phones, and asks for plain words that everyone understands. Where this file differs from the first version, this is why. Kept out on purpose: the hours/minutes/seconds row and its labels, the timer label, the sentence about tightening screws, the sample number in the field, and the beam around the form.

### Context
Mr. O's physical store opened on 2026-12-22. Its online shop accepts purchases from Saturday 12 Dey 1405 (2027-01-02), 10:00 Tehran time. Until then this single page stands in its place.

Most visitors will open it on a phone, many of them from a QR code inside the store.

### Goal
One thing: collect mobile numbers of people who want one SMS when the website is ready. The countdown is the reason to act now; the form is the action.

### Content boundary
The page speaks only about the **website** becoming ready for online shopping. The store is already open, so never write or imply that the store is opening. Do not use «افتتاح», «فروشگاه باز می‌شود» or «به‌زودی باز می‌شویم». Do not invent offers, discounts, numbers, product claims, addresses or testimonials.

### Signature idea: the O is the timer
The letter O of Mr. O is a ring that completes itself.

- The ring has one segment per day between `COUNTDOWN_START` and `LAUNCH_AT`: 9 with the current dates. `getCountdown()` returns the fill ratio of each segment.
- Segments run clockwise from 12 o'clock. Past days are full, today fills gradually, future days show a quiet track. The ring closes at the exact moment the website is due.
- The number of remaining full days sits in the centre with the label «روز مانده». Under one day it counts hours, then minutes, and never shows zero.
- If the logo has its own O, take the ring's proportions, stroke weight and terminals from it. Never redraw or distort the logo itself.
- This is the one bold element. Everything around it stays quiet.

```
  ┌ Mr.O              [logo] ┐
  └ Hyper Market             ┘

       ╭─ ━━━ ─╮
      ┃   ۱۰    ┃
      ┃ روز مانده┃
       ╰─ ━━━ ─╯
  به‌زودی از مستر اُ آنلاین خرید کن

   one line about the SMS
 [ mobile number  | خبرم کن ]
```

This is the mobile order. At 360×640 the ring and the headline are visible without scrolling, and the form is visible at 390×844 without scrolling. On wide screens use the space deliberately; do not just stretch the mobile column.

### Copy
Use these strings exactly. `{date}` and `{time}` come from `LAUNCH_AT`, so they stay true if the date changes.

| Where | Text |
|---|---|
| Brand bar (grey ground, as wide as the field; logo on the right, Latin name from the left edge) | Mr.O in the brand green, and under it Hyper Market in grey |
| Headline | به‌زودی از مستر اُ آنلاین خرید کن |
| Date line (not shown; for screen readers only) | از {date}، ساعت {time} شروع می‌کنیم |
| Centre of the ring | {days} روز مانده; on the last day {hours} ساعت مانده, then {minutes} دقیقه مانده |
| SMS line | شماره‌ات رو بنویس. به محض شروع فعالیت وب‌سایت، بهت پیامک می‌دیم. |
| Input label | شماره موبایل |
| Placeholder | شماره موبایل |
| Button | خبرم کن |
| Pending button | در حال ثبت… |
| Success | ثبت شد. (bold), then: سایت که باز شد، خبرت می‌کنیم. |
| Empty input | شماره‌ات رو ننوشتی. |
| Invalid input | این شماره درست نیست. مثل ۰۹۱۲۱۲۳۴۵۶۷ بنویس. |
| Too many requests | چند دقیقه صبر کن و دوباره امتحان کن. |
| Save failed | ثبت نشد. یه بار دیگه امتحان کن. |
| Time is up, not live (replaces the date line) | سایت هنوز آماده نیست. یه کم دیگه صبر کن. |
| Live headline | سایت مستر اُ آماده است |
| Live button | ورود به سایت |
| Page title | خرید اینترنتی از مستر اُ |
| Meta description | از {date} می‌تونی از سایت مستر اُ خرید کنی. شماره‌ات رو بنویس تا با پیامک خبرت کنیم. In the live state: the live headline. |

The page is the brand green with white text; the brand bar, the field and messages are white islands on it. The ring is kept small (at most 16rem in one column, 24rem in two) so the text has room. The voice is plain and friendly, and speaks to one person («تو»). In one column everything is centred, the page keeps clear of the safe areas with at least 1.5rem at the sides, and it never scrolls: the ring shrinks instead. In two columns text is aligned to the start. With the current date the date line reads: «از پنجشنبه ۱۰ دی، ساعت ۱۰ صبح شروع می‌کنیم». Build the date from `Intl.DateTimeFormat("fa-IR-u-ca-persian", { timeZone: "Asia/Tehran" }).formatToParts()`, because the default order of the parts is wrong for a sentence.

### States

| State | Condition | Page |
|---|---|---|
| Counting | `SITE_LIVE=false`, before `LAUNCH_AT` | Ring, headline, date line, form |
| Time is up | `SITE_LIVE=false`, at or after `LAUNCH_AT` | Closed ring, no digits. The "time is up" text replaces the date line. The form stays. |
| Live | `SITE_LIVE=true`, whatever the time | Closed ring, live headline and a link button to `SHOP_URL`. No date line, no form. |

When the timer reaches zero in an open tab, move to "time is up" and call `router.refresh()`. Then refresh every 60 seconds while the tab is visible, so an open page finds the live state by itself.

### Countdown behaviour
- Send the server's current time to the client and count from it, so a wrong phone clock does not change the result. The first client render must match the server HTML.
- Recalculate from the clock on every tick; never decrement a counter. Correct the value when a hidden tab becomes visible.
- Digits are Persian and roll vertically, one column per digit, animating only `transform`. Digit width is fixed, so nothing shifts.
- NumberFlow and Magic UI's NumberTicker are not usable here: the first does not support Persian digits, the second formats as `en-US`. Build the rolling digit with `motion`.

### Form behaviour
- One field. A Server Action with `useActionState`, which also works before hydration.
- `type="tel"`, `autoComplete="tel-national"`, `dir="ltr"`, font size of at least 16px so iOS does not zoom.
- Validate with `normalizeIranianMobile()` on the server, and on the client at submit. Keep what the person typed when there is an error.
- Save with `onConflictDoNothing`. A number that is already registered gets the same success message, so nobody can probe who has signed up.
- Honeypot field: pretend success, store nothing.
- In-memory rate limit: 30 submissions per 10 minutes per client IP, with old entries removed. It is loose on purpose: people on the store's Wi-Fi and on mobile carriers share an IP. The app sits behind one trusted proxy (Traefik), so read the client IP from the last entry of `x-forwarded-for`.
- Never log phone numbers.
- On success the form is replaced by the message, focus moves to it, and it is announced to screen readers.

### Motion
- The entrance: every part rises into place in reading order (logo, ring and number, headline, date line, SMS line, field), 80ms apart, while the ring draws itself to its current state. CSS only, so it does not wait for JavaScript.
- One short Magic UI `Confetti` burst in brand colours after a successful signup. Load it with a dynamic import so it stays out of the first bundle, and use its `manualstart` prop and `fire()` ref.
- With `prefers-reduced-motion`: no entrance, no confetti, and digits change without rolling.

### Visual rules
- Colours, type and mood come from `brand/`. Define them as Tailwind v4 `@theme` tokens in `globals.css`; no raw colour values in components.
- Avoid the generic look: four countdown cards, purple gradients, gradient text, glass cards, floating particles, small labels above headings, emoji.
- One theme that fits the brand. Do not add a theme switcher.

### Accessibility
WCAG 2.1 AA contrast, visible focus, 44px touch targets. Animated digits are `aria-hidden`; screen readers get the launch date from the headline and date line, not from the ticking ring.

### Metadata
Persian title and description, canonical URL from `SITE_URL`, favicon from the logo, and a static `public/og.png` (1200×630). Do not generate Persian text with `next/og`; its renderer does not shape Persian reliably.

### Out of scope
Sending SMS, OTP, admin panel, CMS, analytics, extra pages.

### Acceptance
1. `pnpm check` passes.
2. All three states work by changing env only, with no rebuild.
3. Signup works with Persian digits, `+98` and pasted numbers with spaces. The database holds `09xxxxxxxxx` once per person.
4. No hydration warnings, no layout shift from the digits, no horizontal scroll at 320px.
5. Lighthouse mobile on the production build: Performance 90 or higher, Accessibility 100.
</brief>

<setup>
Do this first, in order. Use pnpm, and `pnpm dlx` instead of `npx`.

1. If git has uncommitted work that is not yours, leave it alone. Commit only if the user has asked for commits.
2. Initialise shadcn/ui with RTL, then add only what the page needs:
   ```bash
   pnpm dlx shadcn@latest init -b radix -d --rtl
   pnpm dlx shadcn@latest add button input @magicui/border-beam @magicui/confetti
   ```
   If a flag is rejected, check `pnpm dlx shadcn@latest init --help`. If the registry is unreachable, write `cn()` in `src/lib/utils.ts` with `clsx` and `tailwind-merge`, write the button and input yourself, take the two Magic UI files from `https://raw.githubusercontent.com/magicuidesign/magicui/main/apps/www/registry/magicui/` (`border-beam.tsx`, `confetti.tsx`) with their MIT notice, and install `motion` and `canvas-confetti`.
3. Install the rest:
   ```bash
   pnpm add motion drizzle-orm postgres zod server-only
   pnpm add -D drizzle-kit
   ```
   No other runtime dependency should be needed.
4. Create the files in `<tested_files>`. They have been run together on this starter; copy them as they are.
5. In `package.json` set `"type": "module"` and add these scripts:
   ```json
   "typecheck": "next typegen && tsc --noEmit",
   "test": "node --test \"tests/*.test.ts\"",
   "db:generate": "drizzle-kit generate",
   "check": "pnpm lint && pnpm typecheck && pnpm test && pnpm build"
   ```
   The tests need Node 22.18 or newer. In `tsconfig.json` set `allowImportingTsExtensions` to `true`. In `biome.json` exclude `drizzle` and `src/components/ui`. In `pnpm-workspace.yaml` add `esbuild` under `onlyBuiltDependencies`. In `.gitignore` add `!.env.example` after the `.env*` line.
6. Run `pnpm db:generate` and keep the generated `drizzle/` folder in the repository.
7. Remove the starter's demo page, demo SVGs and Google fonts. Load fonts with `next/font/local` only, because the build must not depend on Google. Use the brand font from `brand/fonts`; if there is none, take `Vazirmatn[wght].woff2` and `OFL.txt` from the npm package `vazirmatn`, copy them to `src/fonts`, and do not keep the package as a dependency.
8. Set `<html lang="fa" dir="rtl">`. If shadcn components rely on a direction provider, set it to `rtl`.
9. Append the project rules below to `AGENTS.md`, outside the blocks that Next.js manages:
   - `PROMPT.md` is the source of truth for scope and behaviour; `brand/` is the source of truth for visuals.
   - Code, identifiers and comments are in English. Everything a visitor sees is in Persian.
   - Use logical Tailwind utilities (`ps-`, `me-`, `start-`), never left/right ones.
   - Run `pnpm check` before calling anything done.
   - The app runs as one instance: no Redis, CMS, admin panel, authentication or SMS sending.
</setup>

<tested_files>
`next.config.ts`
```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components stays off on purpose: the only page is rendered per
  // request, so the launch date can change through env without a rebuild.
  output: "standalone",
  outputFileTracingIncludes: { "/*": ["./drizzle/**/*"] },
  reactCompiler: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
```

`src/lib/phone.ts`
```ts
const PERSIAN_ZERO = 0x06f0;
const ARABIC_ZERO = 0x0660;

/** Converts Persian and Arabic-Indic digits to ASCII digits. */
export function toLatinDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - PERSIAN_ZERO))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - ARABIC_ZERO));
}

/**
 * Normalizes an Iranian mobile number to the canonical `09xxxxxxxxx` form.
 * Returns `null` when the input is not a valid Iranian mobile number.
 */
export function normalizeIranianMobile(input: string): string | null {
  // Pasted numbers often carry separators and invisible bidi marks.
  const compact = toLatinDigits(input).replace(
    /[\s\-().\u200c-\u200f\u202a-\u202e\u2066-\u2069]/g,
    "",
  );
  const match = /^(?:\+98|0098|98|0)?(9\d{9})$/.exec(compact);
  return match ? `0${match[1]}` : null;
}
```

`src/lib/countdown.ts`
```ts
const SECOND = 1_000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export type Countdown = {
  isOver: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** Fill ratio (0..1) of each day segment on the O ring, oldest first. */
  segments: number[];
};

/** All arguments are epoch milliseconds. */
export function getCountdown(
  now: number,
  start: number,
  target: number,
): Countdown {
  const count = Math.max(1, Math.round((target - start) / DAY));
  const segmentLength = (target - start) / count;
  // Round up so the display reaches 00:00:00 exactly at the target.
  const left = Math.max(0, Math.ceil((target - now) / SECOND) * SECOND);

  return {
    isOver: now >= target,
    days: Math.floor(left / DAY),
    hours: Math.floor((left % DAY) / HOUR),
    minutes: Math.floor((left % HOUR) / MINUTE),
    seconds: Math.floor((left % MINUTE) / SECOND),
    segments: Array.from({ length: count }, (_, i) =>
      Math.min(
        1,
        Math.max(0, (now - start - i * segmentLength) / segmentLength),
      ),
    ),
  };
}
```

`src/lib/env.ts`
```ts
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
```

`src/db/schema.ts`
```ts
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
```

`src/db/index.ts`
```ts
import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { getEnv } from "@/lib/env";
import * as schema from "./schema";

function createDb() {
  return drizzle(postgres(getEnv().DATABASE_URL, { max: 5 }), { schema });
}

// Reuse one pool across hot reloads in development.
const globalForDb = globalThis as { __db?: ReturnType<typeof createDb> };

export function getDb() {
  globalForDb.__db ??= createDb();
  return globalForDb.__db;
}
```

`src/db/migrate.ts`
```ts
import path from "node:path";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { getDb } from "./index";

/** Runs on server start. Safe because this app is deployed as one instance. */
export async function runMigrations() {
  try {
    await migrate(getDb(), {
      migrationsFolder: path.join(process.cwd(), "drizzle"),
    });
  } catch (error) {
    console.error("Database migration failed, stopping the server.", error);
    // Exit so the container restarts instead of serving a form that cannot save.
    process.exit(1);
  }
}
```

`src/instrumentation.ts`
```ts
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { runMigrations } = await import("./db/migrate");
    await runMigrations();
  }
}
```

`drizzle.config.ts`
```ts
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
});
```

`tests/phone.test.ts`
```ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeIranianMobile } from "../src/lib/phone.ts";

test("accepts every common way of writing an Iranian mobile number", () => {
  for (const input of [
    "09121234567",
    "9121234567",
    "+989121234567",
    "00989121234567",
    "989121234567",
    "۰۹۱۲۱۲۳۴۵۶۷",
    "٠٩١٢١٢٣٤٥٦٧",
    " 0912 123-4567 ",
    "\u202a+98 912 123 4567\u202c",
  ]) {
    assert.equal(normalizeIranianMobile(input), "09121234567", input);
  }
});

test("rejects anything else", () => {
  for (const input of [
    "",
    "0912123456",
    "091212345678",
    "02188776655",
    "+19121234567",
    "0912123456a",
  ]) {
    assert.equal(normalizeIranianMobile(input), null, input);
  }
});
```

`tests/countdown.test.ts`
```ts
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
```

`.env.example`
```bash
DATABASE_URL=postgresql://mro:mro@localhost:5432/mro
SITE_URL=http://localhost:3000

# Tehran is UTC+03:30 all year.
COUNTDOWN_START=2026-12-22T10:00:00+03:30
LAUNCH_AT=2026-12-31T10:00:00+03:30

# Set to true only after the shop is reachable at SHOP_URL.
SITE_LIVE=false
SHOP_URL=https://example.com
```

`compose.dev.yaml`
```yaml
services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: mro
      POSTGRES_PASSWORD: mro
      POSTGRES_DB: mro
    ports: ["5432:5432"]
    volumes: [db:/var/lib/postgresql/data]
volumes:
  db:
```

`Dockerfile`
```dockerfile
FROM node:22-alpine AS base
RUN corepack enable
WORKDIR /app

FROM base AS build
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000 NEXT_TELEMETRY_DISABLED=1
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
```

`.dockerignore`
```text
node_modules
.next
.git
.env*
brand/references
```
</tested_files>

<process>
1. Read, then do the setup, run `pnpm format`, and confirm that `pnpm check` passes.
2. Write a short design plan in `docs/DESIGN.md`: palette tokens with contrast ratios, type scale, mobile and desktop layout, ring geometry, motion timing. Check it against "Visual rules" and revise whatever would fit any other coming soon page.
3. Build tokens, font and layout shell. The page is one Server Component with `export const dynamic = "force-dynamic"` that reads `getEnv()` and picks the state.
4. Build the ring and countdown, then the form and its Server Action, then the three states, then metadata, favicon and `og.png`.
5. Add tests for new pure logic, such as the Persian date text and the rate limiter. Code that tests import must use relative `.ts` imports and must not import `server-only`.
6. Write `README.md` in Persian: local start, environment variables, Dokploy deployment (Dockerfile build, port 3000, one replica, migrations run at start, `SITE_LIVE=true` at launch), and this export command:
   ```bash
   psql "$DATABASE_URL" -c "\copy (select phone, consented_at from coming_soon_subscribers where notified_at is null order by id) to 'subscribers.csv' csv header"
   ```
7. Verify, and fix what you find.
</process>

<suggested_structure>
```
src/app/page.tsx                   server component, picks the state
src/app/actions.ts                 subscribe action
src/components/countdown.tsx       client: clock, ring and digits
src/components/o-ring.tsx          SVG ring
src/components/rolling-digit.tsx
src/components/subscribe-form.tsx
src/lib/launch-date.ts             Persian date text
src/lib/rate-limit.ts
```
Keep client components small. Do not add abstractions that are used once.
</suggested_structure>

<verify>
Work from evidence, not from reading your own code.
- Start the database with `docker compose -f compose.dev.yaml up -d`, copy `.env.example` to `.env`, and run `pnpm dev`.
- Run `pnpm check`, and build the Docker image.
- If you have a browser tool, take screenshots at 320, 390, 768 and 1440 px in all three states, plus the error and success states. Look at each one critically: spacing, Persian line breaks, digit alignment, contrast, whether the ring is the first thing you notice. Fix and repeat. Check the console for hydration warnings, and check reduced motion.
- Submit `۰۹۱۲۱۲۳۴۵۶۷`, `+98 912 123 4567` and an invalid number. Confirm in the database that there is exactly one row, then delete the test row.
- Go through the acceptance list one by one.
If a check cannot run in your environment, say which one. Never report an unrun check as passed.
</verify>

<report>
Finish with a short report in Persian: what was built, the result of each acceptance item, what is missing from `brand/`, and what is left before deployment. No step-by-step story.
</report>
