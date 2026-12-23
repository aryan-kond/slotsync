import { buttonVariants } from "@/components/ui/button";
import { googleCalendarUrl } from "@/lib/calendar";
import { Suspense } from "react";
import { PageLoader } from "@/components/page-loader";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatInTimeZone } from "date-fns-tz";
import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";

async function Details({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const booking = await prisma.booking.findUnique({
    where: { id },
    include: {
      eventType: { select: { title: true, duration: true } },
      host: { select: { name: true, username: true } },
    },
  });

  if (!booking) notFound();

  const tz = booking.guestTimezone;
  const cancelled = booking.status === "CANCELLED";

  const googleUrl = googleCalendarUrl({
    title: `${booking.eventType.title} with ${booking.host.name ?? booking.host.username}`,
    start: booking.startTime,
    end: booking.endTime,
    details: booking.notes ? `Notes: ${booking.notes}` : "Booked via SlotSync",
  });

  return (
    <Card className="w-full max-w-lg items-center gap-6 rounded-3xl p-10 text-center shadow-sm">
      <div className="bg-primary/10 text-primary grid size-16 place-items-center rounded-full">
        <Check className="size-8" />
      </div>

      <div>
        <h1 className="text-2xl font-semibold">
          {cancelled ? "Booking cancelled" : "You're booked!"}
        </h1>

        <p className="text-muted-foreground mt-2">
          {cancelled
            ? "This meeting was cancelled."
            : `You're scheduled with ${booking.host.name ?? booking.host.username}.`}
        </p>
      </div>

      <div className="w-full space-y-2 rounded-2xl border p-6 text-left">
        <p className="text-xl font-semibold">{booking.eventType.title}</p>

        <p className="text-muted-foreground">
          {formatInTimeZone(booking.startTime, tz, "EEEE, MMMM d, yyyy")}
        </p>

        <p className="text-primary font-semibold">
          {formatInTimeZone(booking.startTime, tz, "h:mmaaa")} –{" "}
          {formatInTimeZone(booking.endTime, tz, "h:mmaaa")}
        </p>

        <p className="text-muted-foreground">{tz.replace(/_/g, " ")}</p>
      </div>

      {!cancelled && (
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <a href={`/booking/${booking.id}/ics`} download className={buttonVariants()}>
            Add to calendar (.ics)
          </a>

          <a
            href={googleUrl}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "outline" })}
          >
            Google Calendar
          </a>
        </div>
      )}
    </Card>
  );
}

export default function BookingConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="bg-muted/30 flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <Suspense fallback={<PageLoader />}>
        <Details params={params} />
      </Suspense>

      <Link
        href="/"
        className="text-muted-foreground mt-8 rounded-full bg-white px-5 py-2 shadow-sm"
      >
        Powered by <span className="text-primary font-semibold">SlotSync</span>
      </Link>
    </div>
  );
}
