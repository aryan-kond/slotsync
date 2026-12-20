import { z } from "zod";

export const RESERVED_USERNAMES = ["dashboard", "login", "api", "admin", "settings", "booking"];

export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "At least 3 characters")
  .max(30, "Maximum 30 characters")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only")
  .refine((v) => !RESERVED_USERNAMES.includes(v), "That name is reserved");
