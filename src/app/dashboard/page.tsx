import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";

async function Welcome() {
  const session = await auth();
  if (!session) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, username: true },
  });
  const firstName = user?.name?.split(" ")[0] ?? "there";
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/^https?:\/\//, "");

  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">Hi, {firstName} 👋</h1>
      <p className="text-muted-foreground mt-2 text-lg">
        Your booking link:{" "}
        <span className="text-primary font-semibold">
          {appUrl}/{user?.username}
        </span>
      </p>
    </>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      <div>
        <Suspense fallback={<div className="h-20" />}>
          <Welcome />
        </Suspense>
      </div>
      <Card className="items-center gap-2 rounded-3xl border-dashed p-12 text-center shadow-none">
        <h2 className="text-2xl font-semibold">No event types yet</h2>
        <p className="text-muted-foreground">
          You&apos;ll be able to create them in an upcoming step.
        </p>
      </Card>
    </div>
  );
}
