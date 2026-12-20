import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { computeSlots } from "@/lib/slots";

export async function getOpenSlots(
  host: { id: string; timezone: string },
  eventType: { duration: number; bufferMinutes: number },
  excludeBookingId?: string,
) {
  const now = new Date();
  const [windows, bookings] = await Promise.all([
    prisma.availability.findMany({ where: { userId: host.id } }),
    prisma.booking.findMany({
      where: {
        hostId: host.id,
        status: "CONFIRMED",
        endTime: { gt: now },
        ...(excludeBookingId ? { id: { not: excludeBookingId } } : {}),
      },
      select: {
        startTime: true,
        endTime: true,
        eventType: { select: { bufferMinutes: true } },
      },
    }),
  ]);

  // An existing booking blocks its own time plus its buffer
  const busy = bookings.map((b) => ({
    start: b.startTime,
    end: new Date(b.endTime.getTime() + b.eventType.bufferMinutes * 60_000),
  }));

  return computeSlots({
    hostTimezone: host.timezone,
    windows,
    duration: eventType.duration,
    buffer: eventType.bufferMinutes,
    busy,
    now,
  });
}

export async function getBookingPageData(username: string, slug: string) {
  await connection(); // always render fresh, never cache availability

  const host = await prisma.user.findUnique({
    where: { username },
    select: { id: true, name: true, image: true, timezone: true },
  });
  if (!host) return null;

  const eventType = await prisma.eventType.findFirst({
    where: { userId: host.id, slug, active: true },
    select: { id: true, title: true, description: true, duration: true, bufferMinutes: true },
  });
  if (!eventType) return null;

  const slots = await getOpenSlots(host, eventType);
  return { host, eventType, slots };
}
