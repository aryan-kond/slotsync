import { z } from "zod";

export const eventTypeSchema = z.object({
  title: z.string().trim().min(1, "Give your event a name").max(60, "Name is too long"),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "URL is required")
    .max(40, "URL is too long")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only"),
  description: z.string().trim().max(300, "Keep the description under 300 characters").optional(),
  duration: z.number().int().min(5, "Minimum 5 minutes").max(480, "Maximum 8 hours"),
  bufferMinutes: z.number().int().min(0).max(120),
});

export type EventTypeInput = z.infer<typeof eventTypeSchema>;

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}
