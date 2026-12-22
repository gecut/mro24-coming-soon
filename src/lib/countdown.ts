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
