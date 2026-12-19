import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { EventTypeForm } from "@/components/event-type-form";

async function NewLoader() {
  const session = await auth();
  if (!session) redirect("/login");
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { username: true },
  });
  return <EventTypeForm username={user?.username ?? ""} />;
}

export default function NewEventTypePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <h1 className="text-4xl font-bold tracking-tight">New event type</h1>
      <Suspense fallback={<div className="h-96" />}>
        <NewLoader />
      </Suspense>
    </div>
  );
}
