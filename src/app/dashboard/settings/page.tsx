import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { UsernameForm } from "@/components/username-form";

async function Loader() {
  const session = await auth();
  if (!session) redirect("/login");
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { username: true, name: true, email: true, image: true },
  });
  const host = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/^https?:\/\//, "");

  return (
    <div className="space-y-6">
      <Card className="flex-row items-center gap-5 rounded-3xl p-8 shadow-sm">
        <Avatar className="size-16">
          <AvatarImage src={user?.image ?? undefined} alt={user?.name ?? "You"} />
          <AvatarFallback className="text-xl">
            {user?.name?.[0]?.toUpperCase() ?? "U"}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="text-xl font-semibold">{user?.name ?? "Your account"}</p>
          <p className="text-muted-foreground truncate">{user?.email}</p>
        </div>
      </Card>
      <UsernameForm initial={user?.username ?? ""} host={host} />
    </div>
  );
}

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
      <Suspense fallback={<div className="h-64" />}>
        <Loader />
      </Suspense>
    </div>
  );
}
