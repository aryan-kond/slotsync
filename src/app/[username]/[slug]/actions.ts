"use server";

import { prisma } from "@/lib/prisma";
import { getOpenSlots } from "@/lib/booking-data";
import { bookingSchema } from "@/lib/validations/booking";

type Result = { ok: true; id: string } | { ok: false; error: string; slotTaken?: boolean };

export async function createBooking(input: unknown): Promise<Result> {
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid details" };
  }
  const { username, slug, start, timezone, name, email, notes } = parsed.data;

  const host = await prisma.user.findUnique({
    where: { username },
    select: { id: true, timezone: true },
  });
  if (!host) return { ok: false, error: "Host not found" };

  const eventType = await prisma.eventType.findFirst({
    where: { userId: host.id, slug, active: true },
    select: { id: true, duration: true, bufferMinutes: true },
  });
  if (!eventType) return { ok: false, error: "This event is no longer available" };

  // Layer 1: the time must be one of the genuinely open slots
  const startDate = new Date(start);
  const slots = await getOpenSlots(host, eventType);
  if (!slots.includes(startDate.toISOString())) {
    return {
      ok: false,
      error: "That time is no longer available. Please pick another.",
      slotTaken: true,
    };
  }

  const endDate = new Date(startDate.getTime() + eventType.duration * 60_000);

  try {
    // Layer 2: the database exclusion constraint rejects overlaps even in a race
    const booking = await prisma.booking.create({
      data: {
        eventTypeId: eventType.id,
        hostId: host.id,
        guestName: name,
        guestEmail: email,
        guestTimezone: timezone,
        notes: notes || null,
        startTime: startDate,
        endTime: endDate,
      },
      select: { id: true },
    });
    return { ok: true, id: booking.id };
  } catch (err) {
    const clash = await prisma.booking.findFirst({
      where: {
        hostId: host.id,
        status: "CONFIRMED",
        startTime: { lt: endDate },
        endTime: { gt: startDate },
      },
      select: { id: true },
    });
    if (clash) {
      return {
        ok: false,
        error: "Someone just booked that time. Please pick another.",
        slotTaken: true,
      };
    }
    throw err;
  }
}
