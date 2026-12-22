const TIME_ZONE = "Asia/Tehran";

/** The default part order of this locale is wrong inside a sentence. */
const dateFormat = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  timeZone: TIME_ZONE,
  weekday: "long",
  day: "numeric",
  month: "long",
});

const clockFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const number = new Intl.NumberFormat("fa-IR");
const twoDigits = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 });

function partsOf(format: Intl.DateTimeFormat, time: number) {
  const parts = format.formatToParts(time);
  return (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
}

function dayPeriod(hour: number): string {
  if (hour === 0) return "شب";
  if (hour < 4) return "بامداد";
  if (hour < 12) return "صبح";
  if (hour === 12) return "ظهر";
  if (hour < 17) return "بعدازظهر";
  if (hour < 20) return "عصر";
  return "شب";
}

/** `date` reads like «شنبه ۱۲ دی», `time` like «۱۰ صبح» or «۶:۳۰ عصر». */
export function formatLaunchDate(launchAt: number): {
  date: string;
  time: string;
} {
  const day = partsOf(dateFormat, launchAt);
  const clock = partsOf(clockFormat, launchAt);
  const hour = Number(clock("hour"));
  const minute = Number(clock("minute"));
  const hour12 = number.format(hour % 12 || 12);
  const shown = minute === 0 ? hour12 : `${hour12}:${twoDigits.format(minute)}`;

  return {
    date: `${day("weekday")} ${day("day")} ${day("month")}`,
    time: `${shown} ${dayPeriod(hour)}`,
  };
}
