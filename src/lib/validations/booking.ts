import { z } from "zod";
import { isValidTimezone } from "@/lib/validations/availability";

export const bookingSchema = z.object({
  username: z.string().min(1),
  slug: z.string().min(1),
  start: z.string().datetime("Invalid time"),
  timezone: z.string().refine(isValidTimezone, "Invalid timezone"),
  name: z.string().trim().min(1, "Please enter your name").max(80, "Name is too long"),
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  notes: z.string().trim().max(500, "Keep notes under 500 characters").optional(),
});
