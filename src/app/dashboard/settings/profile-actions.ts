"use server";

import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

type Result = { ok: true } | { ok: false; error: string };

const nameSchema = z.string().trim().min(2, "Enter your full name").max(60, "Name is too long");

const passwordSchema = z
  .object({
    current: z.string().optional(),
    next: z
      .string()
      .min(8, "Use at least 8 characters")
      .max(72, "Use at most 72 characters")
      .regex(/[A-Za-z]/, "Include at least one letter")
      .regex(/\d/, "Include at least one number"),
    confirm: z.string(),
  })
  .refine((d) => d.next === d.confirm, { message: "Passwords don't match", path: ["confirm"] });

export async function updateName(input: string): Promise<Result> {
  const session = await auth();
  if (!session) return { ok: false, error: "Not signed in" };

  const parsed = nameSchema.safeParse(input);
  if (!parsed.success)
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid name" };

  await prisma.user.update({ where: { id: session.user.id }, data: { name: parsed.data } });
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}

export async function uploadAvatar(
  formData: FormData,
): Promise<{ ok: true; image: string } | { ok: false; error: string }> {
  const session = await auth();
  if (!session) return { ok: false, error: "Not signed in" };

  const file = formData.get("photo");
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Choose a photo" };
  if (file.size > 300_000) return { ok: false, error: "Photo is too large" };

  const bytes = new Uint8Array(await file.arrayBuffer());
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (!isJpeg) return { ok: false, error: "Unsupported image" };

  const image = `/api/avatar/${session.user.id}?v=${Date.now()}`;
  await prisma.user.update({ where: { id: session.user.id }, data: { avatar: bytes, image } });

  revalidatePath("/dashboard", "layout");
  return { ok: true, image };
}

export async function changePassword(input: unknown): Promise<Result> {
  const session = await auth();
  if (!session) return { ok: false, error: "Not signed in" };

  const parsed = passwordSchema.safeParse(input);
  if (!parsed.success)
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid password" };

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { passwordHash: true },
  });

  // Accounts that already have a password must prove they know it
  if (user?.passwordHash) {
    const valid = parsed.data.current
      ? await bcrypt.compare(parsed.data.current, user.passwordHash)
      : false;
    if (!valid) return { ok: false, error: "Current password is wrong" };
  }

  await prisma.user.update({
    where: { id: session.user.id },
    data: { passwordHash: await bcrypt.hash(parsed.data.next, 12) },
  });
  return { ok: true };
}
