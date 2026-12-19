// ICS-style UTC stamp: 2026-12-20T09:30:00.000Z -> 20261220T093000Z
const stamp = (d: Date) =>
  d
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

export function googleCalendarUrl({
  title,
  start,
  end,
  details,
}: {
  title: string;
  start: Date;
  end: Date;
  details: string;
}) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${stamp(start)}/${stamp(end)}`,
    details,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
