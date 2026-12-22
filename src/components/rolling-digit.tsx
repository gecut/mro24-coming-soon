"use client";

import { AnimatePresence, motion } from "motion/react";

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const EASE = [0.22, 1, 0.36, 1] as const;

/** One fixed-width column. A new digit rolls in from above. */
function RollingDigit({
  digit,
  still,
  width,
}: {
  digit: number;
  still: boolean;
  width: string;
}) {
  return (
    <span
      className={`inline-grid h-[1em] ${width} grid-cols-1 grid-rows-1 overflow-y-clip`}
    >
      {still ? (
        <span className="flex items-center justify-center">
          {PERSIAN_DIGITS[digit]}
        </span>
      ) : (
        <AnimatePresence initial={false}>
          <motion.span
            key={digit}
            className="col-start-1 row-start-1 flex items-center justify-center"
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {PERSIAN_DIGITS[digit]}
          </motion.span>
        </AnimatePresence>
      )}
    </span>
  );
}

/**
 * One fixed width per digit. The narrow glyphs ۰ and ۱ get narrower columns,
 * which keeps «۱۰» reading as one number.
 */
function columnWidth(digit: number) {
  if (digit === 0) return "w-[0.5em]";
  return digit === 1 ? "w-[0.38em]" : "w-[0.64em]";
}

export function RollingNumber({
  value,
  still,
}: {
  value: number;
  still: boolean;
}) {
  const digits = [...String(value)];

  return (
    <span dir="ltr" className="inline-flex leading-none tabular-nums">
      {digits.map((digit, index) => (
        <RollingDigit
          // biome-ignore lint/suspicious/noArrayIndexKey: counted from the right, so a column keeps its place when 10 turns to 9
          key={digits.length - index}
          digit={Number(digit)}
          still={still}
          width={columnWidth(Number(digit))}
        />
      ))}
    </span>
  );
}
