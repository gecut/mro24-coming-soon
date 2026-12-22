/** What the centre of the ring says: days, then hours, then minutes. */
export function getRingLabel({
  days,
  hours,
  minutes,
}: {
  days: number;
  hours: number;
  minutes: number;
}) {
  if (days > 0) return { value: days, label: "روز مانده" };
  if (hours > 0) return { value: hours, label: "ساعت مانده" };
  // Never zero while time is left.
  return { value: Math.max(1, minutes), label: "دقیقه مانده" };
}
