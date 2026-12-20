"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

type Result = { ok: true } | { ok: false; error: string };

const nameSchema = z.string().trim().min(2, "Enter your full name").max(60, "Name is too long");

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

export async function removeAvatar(): Promise<Result> {
  const session = await auth();
  if (!session) return { ok: false, error: "Not signed in" };

  await prisma.user.update({ where: { id: session.user.id }, data: { avatar: null, image: null } });
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}
