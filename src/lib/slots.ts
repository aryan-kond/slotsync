import { formatInTimeZone, fromZonedTime } from "date-fns-tz";

export type Window = { dayOfWeek: number; startTime: string; endTime: string };
export type Busy = { start: Date; end: Date };

const MIN_NOTICE_MINUTES = 60; // can't book within the next hour
const DAYS_AHEAD = 60;

export function computeSlots({
  hostTimezone,
  windows,
  duration,
  buffer,
  busy,
  now,
}: {
  hostTimezone: string;
  windows: Window[];
  duration: number;
  buffer: number;
  busy: Busy[];
  now: Date;
}): string[] {
  const earliest = now.getTime() + MIN_NOTICE_MINUTES * 60_000;
  const step = Math.min(Math.max(duration, 15), 30); // slot start interval in minutes
  const [y, m, d] = formatInTimeZone(now, hostTimezone, "yyyy-MM-dd").split("-").map(Number);

  const slots: string[] = [];

  for (let i = 0; i < DAYS_AHEAD; i++) {
    // Plain calendar-date math in UTC, so DST can't skew it
    const day = new Date(Date.UTC(y, m - 1, d + i));
    const dateStr = day.toISOString().slice(0, 10);
    const dow = day.getUTCDay();

    for (const w of windows.filter((x) => x.dayOfWeek === dow)) {
      const winStart = fromZonedTime(`${dateStr}T${w.startTime}:00`, hostTimezone).getTime();
      const winEnd = fromZonedTime(`${dateStr}T${w.endTime}:00`, hostTimezone).getTime();

      for (let t = winStart; t + duration * 60_000 <= winEnd; t += step * 60_000) {
        if (t < earliest) continue;
        const blockedEnd = t + (duration + buffer) * 60_000;
        const clash = busy.some((b) => t < b.end.getTime() && blockedEnd > b.start.getTime());
        if (!clash) slots.push(new Date(t).toISOString());
      }
    }
  }

  return [...new Set(slots)].sort();
}
