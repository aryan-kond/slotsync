"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { availabilitySchema } from "@/lib/validations/availability";

export async function saveAvailability(
  input: unknown,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const session = await auth();
  if (!session) return { ok: false, error: "Not signed in" };

  const parsed = availabilitySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { timezone, days } = parsed.data;
  const userId = session.user.id;

  await prisma.$transaction([
    prisma.availability.deleteMany({ where: { userId } }),
    prisma.availability.createMany({
      data: days
        .filter((d) => d.enabled)
        .map((d) => ({ userId, dayOfWeek: d.dayOfWeek, startTime: d.start, endTime: d.end })),
    }),
    prisma.user.update({ where: { id: userId }, data: { timezone } }),
  ]);

  revalidatePath("/dashboard/availability");
  return { ok: true };
}
