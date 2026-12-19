import { createEvent, type EventAttributes } from "ics";
import { prisma } from "@/lib/prisma";

const toParts = (d: Date): [number, number, number, number, number] => [
  d.getUTCFullYear(),
  d.getUTCMonth() + 1,
  d.getUTCDate(),
  d.getUTCHours(),
  d.getUTCMinutes(),
];

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const booking = await prisma.booking.findUnique({
    where: { id },
    include: {
      eventType: { select: { title: true } },
      host: { select: { name: true, email: true, username: true } },
    },
  });
  if (!booking || booking.status !== "CONFIRMED") {
    return new Response("Booking not found", { status: 404 });
  }

  const hostName = booking.host.name ?? booking.host.username ?? "Host";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const event: EventAttributes = {
    uid: `${booking.id}@slotsync`,
    productId: "slotsync",
    title: `${booking.eventType.title} with ${hostName}`,
    description: booking.notes ? `Notes: ${booking.notes}` : "Booked via SlotSync",
    start: toParts(booking.startTime),
    startInputType: "utc",
    startOutputType: "utc",
    end: toParts(booking.endTime),
    endInputType: "utc",
    endOutputType: "utc",
    url: `${appUrl}/booking/${booking.id}`,
    status: "CONFIRMED",
    organizer: { name: hostName, email: booking.host.email },
    attendees: [{ name: booking.guestName, email: booking.guestEmail, rsvp: true }],
  };

  const { error, value } = createEvent(event);
  if (error || !value) return new Response("Could not create calendar file", { status: 500 });

  return new Response(value, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="slotsync-${booking.id}.ics"`,
    },
  });
}
