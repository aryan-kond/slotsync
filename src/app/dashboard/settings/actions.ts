"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { usernameSchema } from "@/lib/username";

type Result = { ok: true; username: string } | { ok: false; error: string };

export async function updateUsername(input: string): Promise<Result> {
  const session = await auth();
  if (!session) return { ok: false, error: "Not signed in" };

  const parsed = usernameSchema.safeParse(input);
  if (!parsed.success)
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid name" };

  const username = parsed.data;
  const taken = await prisma.user.findUnique({ where: { username }, select: { id: true } });
  if (taken && taken.id !== session.user.id)
    return { ok: false, error: "That name is already taken" };

  try {
    await prisma.user.update({ where: { id: session.user.id }, data: { username } });
  } catch {
    return { ok: false, error: "That name was just taken. Try another." };
  }

  revalidatePath("/dashboard", "layout");
  return { ok: true, username };
}
