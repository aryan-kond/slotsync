import { Suspense } from "react";
import { PageLoader } from "@/components/page-loader";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getOpenSlots } from "@/lib/booking-data";
import { BookingPicker } from "@/components/booking-picker";

async function Loader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session) redirect("/login");

  const booking = await prisma.booking.findFirst({
    where: { id, hostId: session.user.id, status: "CONFIRMED" },
    include: {
      eventType: { select: { title: true, slug: true, duration: true, bufferMinutes: true } },
      host: { select: { id: true, name: true, image: true, username: true, timezone: true } },
    },
  });
  if (!booking) notFound();

  const slots = await getOpenSlots(booking.host, booking.eventType, booking.id);

  return (
    <div className="flex justify-center">
      <BookingPicker
        username={booking.host.username ?? ""}
        slug={booking.eventType.slug}
        hostName={booking.host.name ?? "You"}
        hostImage={booking.host.image}
        title={`${booking.eventType.title} with ${booking.guestName}`}
        description={null}
        duration={booking.eventType.duration}
        slots={slots}
        rescheduleId={booking.id}
      />
    </div>
  );
}

export default function ReschedulePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/dashboard/bookings" className="text-muted-foreground hover:text-foreground">
          ← Back to bookings
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Reschedule</h1>
      </div>
      <Suspense fallback={<PageLoader />}>
        <Loader params={params} />
      </Suspense>
    </div>
  );
}
