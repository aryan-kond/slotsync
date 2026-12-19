"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { eventTypeSchema } from "@/lib/validations/event-type";

type Result = { ok: true } | { ok: false; error: string };

async function getUserId() {
  const session = await auth();
  return session?.user.id ?? null;
}

export async function createEventType(input: unknown): Promise<Result> {
  const userId = await getUserId();
  if (!userId) return { ok: false, error: "Not signed in" };

  const parsed = eventTypeSchema.safeParse(input);
  if (!parsed.success)
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };

  const { description, ...data } = parsed.data;
  const taken = await prisma.eventType.findUnique({
    where: { userId_slug: { userId, slug: data.slug } },
  });
  if (taken) return { ok: false, error: "You already use that URL. Pick another." };

  await prisma.eventType.create({ data: { ...data, description: description || null, userId } });
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function updateEventType(id: string, input: unknown): Promise<Result> {
  const userId = await getUserId();
  if (!userId) return { ok: false, error: "Not signed in" };

  const parsed = eventTypeSchema.safeParse(input);
  if (!parsed.success)
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };

  const { description, ...data } = parsed.data;
  const taken = await prisma.eventType.findUnique({
    where: { userId_slug: { userId, slug: data.slug } },
  });
  if (taken && taken.id !== id)
    return { ok: false, error: "You already use that URL. Pick another." };

  const res = await prisma.eventType.updateMany({
    where: { id, userId },
    data: { ...data, description: description || null },
  });
  if (res.count === 0) return { ok: false, error: "Event type not found" };

  revalidatePath("/dashboard");
  return { ok: true };
}

export async function deleteEventType(id: string): Promise<Result> {
  const userId = await getUserId();
  if (!userId) return { ok: false, error: "Not signed in" };

  await prisma.eventType.deleteMany({ where: { id, userId } });
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function toggleEventType(id: string, active: boolean): Promise<Result> {
  const userId = await getUserId();
  if (!userId) return { ok: false, error: "Not signed in" };

  await prisma.eventType.updateMany({ where: { id, userId }, data: { active } });
  revalidatePath("/dashboard");
  return { ok: true };
}
