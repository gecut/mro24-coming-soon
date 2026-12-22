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
