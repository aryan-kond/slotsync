import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EventTypeCard } from "@/components/event-type-card";

async function DashboardContent() {
  const session = await auth();
  if (!session) redirect("/login");
  const userId = session.user.id;

  const [user, eventTypes] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { name: true, username: true } }),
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
  ]);

  const firstName = user?.name?.split(" ")[0] ?? "there";
  const username = user?.username ?? "";
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/^https?:\/\//, "");

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Hi, {firstName} 👋</h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Your booking link:{" "}
            <span className="text-primary font-semibold">
              {appUrl}/{username}
            </span>
          </p>
        </div>
        <Link href="/dashboard/event-types/new" className={buttonVariants({ size: "lg" })}>
          + New event type
        </Link>
      </div>

      {eventTypes.length === 0 ? (
        <Card className="items-center gap-4 rounded-3xl border-dashed p-12 text-center shadow-none">
          <h2 className="text-2xl font-semibold">No event types yet</h2>
          <p className="text-muted-foreground">Create your first one, like a 15-min intro call.</p>
          <Link href="/dashboard/event-types/new" className={buttonVariants({ size: "lg" })}>
            Create event type
          </Link>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {eventTypes.map((et) => (
            <EventTypeCard key={et.id} eventType={et} username={username} />
          ))}
        </div>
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
