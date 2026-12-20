"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getOpenSlots } from "@/lib/booking-data";

type Result = { ok: true } | { ok: false; error: string };

export async function cancelBooking(id: string): Promise<Result> {
  const session = await auth();
  if (!session) return { ok: false, error: "Not signed in" };

  const res = await prisma.booking.updateMany({
    where: { id, hostId: session.user.id, status: "CONFIRMED" },
    data: { status: "CANCELLED" },
  });
  if (res.count === 0) return { ok: false, error: "Booking not found" };

  revalidatePath("/dashboard/bookings");
  return { ok: true };
}

export async function rescheduleBooking(id: string, start: string): Promise<Result> {
  const session = await auth();
  if (!session) return { ok: false, error: "Not signed in" };

  const startDate = new Date(start);
  if (Number.isNaN(startDate.getTime())) return { ok: false, error: "Invalid time" };

  const booking = await prisma.booking.findFirst({
    where: { id, hostId: session.user.id, status: "CONFIRMED" },
    include: {
      eventType: { select: { duration: true, bufferMinutes: true } },
      host: { select: { id: true, timezone: true } },
    },
  });
  if (!booking) return { ok: false, error: "Booking not found" };

  const slots = await getOpenSlots(booking.host, booking.eventType, booking.id);
  if (!slots.includes(startDate.toISOString())) {
    return { ok: false, error: "That time isn't available. Pick another." };
  }

  const endDate = new Date(startDate.getTime() + booking.eventType.duration * 60_000);
  try {
    // The database exclusion lock still guards against races
    await prisma.booking.update({
      where: { id },
      data: { startTime: startDate, endTime: endDate },
    });
  } catch {
    return { ok: false, error: "That time was just taken. Pick another." };
  }

  revalidatePath("/dashboard/bookings");
  return { ok: true };
}
