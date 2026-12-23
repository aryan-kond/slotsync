import { Suspense } from "react";
import { PageLoader } from "@/components/page-loader";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { AvailabilityForm } from "@/components/availability-form";
import type { DayInput } from "@/lib/validations/availability";

async function AvailabilityLoader() {
  const session = await auth();
  if (!session) redirect("/login");
  const userId = session.user.id;

  const [user, rows] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { timezone: true } }),
    prisma.availability.findMany({ where: { userId } }),
  ]);

  const firstTime = rows.length === 0;
  const days: DayInput[] = Array.from({ length: 7 }, (_, dayOfWeek) => {
    const row = rows.find((r) => r.dayOfWeek === dayOfWeek);
    return {
      dayOfWeek,
      enabled: firstTime ? dayOfWeek >= 1 && dayOfWeek <= 5 : !!row,
      start: row?.startTime ?? "09:00",
      end: row?.endTime ?? "17:00",
    };
  });

  return <AvailabilityForm initialTimezone={user?.timezone ?? "Asia/Kolkata"} initialDays={days} />;
}

export default function AvailabilityPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Availability</h1>
        <p className="text-muted-foreground mt-2 text-base">
          Set when people can book you. Guests only see times inside these hours.
        </p>
      </div>
      <Suspense fallback={<PageLoader />}>
        <AvailabilityLoader />
      </Suspense>
    </div>
  );
}
