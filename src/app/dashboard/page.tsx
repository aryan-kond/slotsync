import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { formatInTimeZone } from "date-fns-tz";
import { Plus } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { toneAt } from "@/lib/card-tones";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CopyLink } from "@/components/copy-link";
import { EmptyState } from "@/components/empty-state";
import { EventTypeCard } from "@/components/event-type-card";

function greeting(hour: number) {
  return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
}

function Stat({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string | number;
  hint: string;
  tone: number;
}) {
  const t = toneAt(tone);

  return (
    <Card className={cn("shadow-glass gap-1 rounded-3xl border-t-4 p-6", t.card, t.top)}>
      <p className="text-muted-foreground font-medium">{label}</p>
      <p className={cn("text-3xl font-semibold tracking-tight", t.text)}>{value}</p>
      <p className="text-muted-foreground truncate">{hint}</p>
    </Card>
  );
}

async function DashboardContent() {
  const session = await auth();
  if (!session) redirect("/login");

  const userId = session.user.id;

  const now = new Date();
  const weekEnd = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const upcoming = {
    hostId: userId,
    status: "CONFIRMED" as const,
    startTime: { gt: now },
  };

  const [user, eventTypes, upcomingCount, weekCount, next] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: { name: true, username: true, timezone: true },
    }),
    prisma.eventType.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        title: true,
        slug: true,
        duration: true,
        bufferMinutes: true,
        active: true,
      },
    }),
    prisma.booking.count({ where: upcoming }),
    prisma.booking.count({
      where: {
        ...upcoming,
        startTime: { gt: now, lt: weekEnd },
      },
    }),
    prisma.booking.findFirst({
      where: upcoming,
      orderBy: { startTime: "asc" },
      select: { startTime: true, guestName: true },
    }),
  ]);

  const tz = user?.timezone ?? "Asia/Kolkata";
  const firstName = user?.name?.split(" ")[0] ?? "there";
  const username = user?.username ?? "";
  const host = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/^https?:\/\//, "");
  const hour = Number(formatInTimeZone(now, tz, "H"));

  return (
    <div className="space-y-10">
      <div>
        <p className="text-muted-foreground text-base font-medium">
          {formatInTimeZone(now, tz, "EEEE, MMMM d")}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          {greeting(hour)}, {firstName}
        </h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Stat label="Upcoming" value={upcomingCount} hint="Confirmed meetings" tone={0} />
        <Stat label="This week" value={weekCount} hint="Next 7 days" tone={1} />
        <Stat
          label="Next meeting"
          value={next ? formatInTimeZone(next.startTime, tz, "EEE, h:mmaaa") : "None"}
          hint={next ? `with ${next.guestName}` : "Share your link to get booked"}
          tone={2}
        />
      </div>

      <div className="glass flex flex-wrap items-center justify-between gap-3 rounded-full py-2 pr-2 pl-6">
        <div className="flex min-w-0 items-center gap-4">
          <span className="text-muted-foreground shrink-0 text-base font-medium">Booking link</span>
          <CopyLink path={`/${username}`} label={`${host}/${username}`} />
        </div>

        <Link
          href={`/${username}`}
          target="_blank"
          className={buttonVariants({ variant: "outline" })}
        >
          View page
        </Link>
      </div>

      {eventTypes.length === 0 ? (
        <EmptyState />
      ) : (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Event types</h2>
            <Link href="/dashboard/event-types/new" className={buttonVariants()}>
              <Plus /> New event
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {eventTypes.map((et, i) => (
              <EventTypeCard key={et.id} eventType={et} username={username} tone={i + 3} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="h-96" />}>
      <DashboardContent />
    </Suspense>
  );
}
