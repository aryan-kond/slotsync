"use server";

import { AuthError } from "next-auth";
import bcrypt from "bcryptjs";
import { signIn } from "@/auth";
import { prisma } from "@/lib/prisma";
import { uniqueUsername } from "@/lib/username";
import { loginSchema, signupSchema } from "@/lib/validations/auth";

type Fail = { ok: false; error: string };

async function signInWithPassword(email: string, password: string): Promise<Fail> {
  try {
    await signIn("credentials", { email, password, redirectTo: "/dashboard" });
  } catch (err) {
    if (err instanceof AuthError) return { ok: false, error: "Wrong email or password" };
    throw err; // lets the redirect through on success
  }
  return { ok: false, error: "Something went wrong. Try again." };
}

export async function loginWithEmail(input: unknown): Promise<Fail> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success)
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid details" };
  return signInWithPassword(parsed.data.email, parsed.data.password);
}

export async function signUpWithEmail(input: unknown): Promise<Fail> {
  const parsed = signupSchema.safeParse(input);
  if (!parsed.success)
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid details" };
  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({
    where: { email },
    select: { passwordHash: true },
  });
  if (existing) {
    return {
      ok: false,
      error: existing.passwordHash
        ? "An account with this email already exists. Try logging in."
        : "This email uses Google sign-in. Continue with Google instead.",
    };
  }

  await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      username: await uniqueUsername(name, email),
    },
  });

  return signInWithPassword(email, password);
}
