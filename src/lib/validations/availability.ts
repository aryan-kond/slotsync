import { z } from "zod";

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use HH:MM format");

export function isValidTimezone(tz: string) {
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

export const availabilitySchema = z
  .object({
    timezone: z.string().refine(isValidTimezone, "Invalid timezone"),
    days: z
      .array(
        z.object({
          dayOfWeek: z.number().int().min(0).max(6),
          enabled: z.boolean(),
          start: time,
          end: time,
        }),
      )
      .length(7),
  })
  .refine((d) => d.days.every((x) => !x.enabled || x.end > x.start), {
    message: "End time must be after start time",
    path: ["days"],
  });

export type AvailabilityInput = z.infer<typeof availabilitySchema>;
export type DayInput = AvailabilityInput["days"][number];
