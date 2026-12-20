import { z } from "zod";
import { prisma } from "@/lib/prisma";

export const RESERVED_USERNAMES = [
  "dashboard",
  "login",
  "signup",
  "api",
  "admin",
  "settings",
  "booking",
];

export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "At least 3 characters")
  .max(30, "Maximum 30 characters")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only")
  .refine((v) => !RESERVED_USERNAMES.includes(v), "That name is reserved");

// "Aryan Sharma" -> "aryansharma" (adds digits if taken)
export async function uniqueUsername(name: string | null | undefined, email: string) {
  const source = name?.trim() || email.split("@")[0];
  const base =
    source
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .slice(0, 20) || "user";
  let candidate = base;
  while (
    RESERVED_USERNAMES.includes(candidate) ||
    (await prisma.user.findUnique({ where: { username: candidate } }))
  ) {
    candidate = `${base}${Math.floor(100 + Math.random() * 900)}`;
  }
  return candidate;
}
