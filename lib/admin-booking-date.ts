export type AdminBookingDateFormat = "createdAt" | "calendar";

const tashkentOffsetMilliseconds = 5 * 60 * 60 * 1000;
const utcTimestampPattern = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,3}))?Z$/;
const calendarDatePattern = /^(\d{4})-(\d{2})-(\d{2})$/;

function twoDigits(value: number) {
  return String(value).padStart(2, "0");
}

export function formatAdminBookingDate(value: string, format: AdminBookingDateFormat) {
  if (format === "calendar") {
    const match = calendarDatePattern.exec(value);
    return match ? `${match[3]}.${match[2]}.${match[1]}` : "—";
  }

  const match = utcTimestampPattern.exec(value);
  if (!match) return "—";

  const [, year, month, day, hours, minutes, seconds, milliseconds = "0"] = match;
  const utcTimestamp = Date.UTC(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hours),
    Number(minutes),
    Number(seconds),
    Number(milliseconds.padEnd(3, "0")),
  );
  const tashkentTime = new Date(utcTimestamp + tashkentOffsetMilliseconds);

  return `${twoDigits(tashkentTime.getUTCDate())}.${twoDigits(tashkentTime.getUTCMonth() + 1)}.${tashkentTime.getUTCFullYear()}, ${twoDigits(tashkentTime.getUTCHours())}:${twoDigits(tashkentTime.getUTCMinutes())}`;
}
