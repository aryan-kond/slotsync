import { Suspense } from "react";
import { PageLoader } from "@/components/page-loader";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { EventTypeForm } from "@/components/event-type-form";

async function EditLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session) redirect("/login");

  const [user, eventType] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.user.id }, select: { username: true } }),
    prisma.eventType.findFirst({ where: { id, userId: session.user.id } }),
  ]);
  if (!eventType) notFound();

  return <EventTypeForm username={user?.username ?? ""} initial={eventType} />;
}

export default function EditEventTypePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <h1 className="text-3xl font-semibold tracking-tight">Edit event</h1>
      <Suspense fallback={<PageLoader />}>
        <EditLoader params={params} />
      </Suspense>
    </div>
  );
}
