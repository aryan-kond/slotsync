import { Suspense } from "react";
import { PageLoader } from "@/components/page-loader";
import { redirect } from "next/navigation";
import { formatInTimeZone } from "date-fns-tz";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { BookingCard, type BookingCardData } from "@/components/booking-card";
import { Card } from "@/components/ui/card";

async function BookingsLoader() {
  const session = await auth();
  if (!session) redirect("/login");
  const userId = session.user.id;

  const [user, bookings] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { timezone: true } }),
    prisma.booking.findMany({
      where: { hostId: userId },
      orderBy: { startTime: "asc" },
      include: { eventType: { select: { title: true } } },
    }),
  ]);

  const tz = user?.timezone ?? "Asia/Kolkata";
  const now = new Date();
  const isUpcoming = (b: (typeof bookings)[number]) => b.status === "CONFIRMED" && b.endTime > now;

  const toCard = (b: (typeof bookings)[number]): BookingCardData => ({
    id: b.id,
    title: b.eventType.title,
    guestName: b.guestName,
    guestEmail: b.guestEmail,
    guestTz: b.guestTimezone,
    notes: b.notes,
    state: b.status === "CANCELLED" ? "cancelled" : isUpcoming(b) ? "upcoming" : "done",
    hostDate: formatInTimeZone(b.startTime, tz, "EEEE, MMM d, yyyy"),
    hostTime: `${formatInTimeZone(b.startTime, tz, "h:mmaaa")} – ${formatInTimeZone(b.endTime, tz, "h:mmaaa")}`,
    guestTime: formatInTimeZone(b.startTime, b.guestTimezone, "EEE, MMM d, h:mmaaa"),
  });

  const upcoming = bookings.filter(isUpcoming).map(toCard);
  const past = bookings
    .filter((b) => !isUpcoming(b))
    .reverse()
    .slice(0, 20)
    .map(toCard);

  return (
    <div className="space-y-12">
      <p className="text-muted-foreground">Times shown in {tz.replace(/_/g, " ")}.</p>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Upcoming</h2>
        {upcoming.length === 0 ? (
          <Card className="items-center rounded-3xl border-dashed p-12 text-center shadow-none">
            <p className="text-muted-foreground text-base">
              No upcoming meetings. Share your link to get booked!
            </p>
          </Card>
        ) : (
          upcoming.map((b) => <BookingCard key={b.id} b={b} />)
        )}
      </section>

      {past.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">History</h2>
          {past.map((b) => (
            <BookingCard key={b.id} b={b} />
          ))}
        </section>
      )}
    </div>
  );
}

export default function BookingsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-semibold tracking-tight">Bookings</h1>
      <Suspense fallback={<PageLoader />}>
        <BookingsLoader />
      </Suspense>
    </div>
  );
}
