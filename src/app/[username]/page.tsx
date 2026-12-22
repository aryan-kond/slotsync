import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { toneAt } from "@/lib/card-tones";
import { cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";

async function Profile({ params }: { params: Promise<{ username: string }> }) {
  await connection();

  const { username } = await params;

  const host = await prisma.user.findUnique({
    where: { username },
    select: {
      name: true,
      image: true,
      eventTypes: {
        where: { active: true },
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          title: true,
          slug: true,
          duration: true,
          description: true,
        },
      },
    },
  });

  if (!host) notFound();

  return (
    <div className="w-full max-w-2xl space-y-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <Avatar className="size-20">
          <AvatarImage src={host.image ?? undefined} alt={host.name ?? username} />
          <AvatarFallback>{(host.name ?? username)[0]?.toUpperCase()}</AvatarFallback>
        </Avatar>

        <h1 className="text-3xl font-semibold">{host.name ?? username}</h1>

        <p className="text-muted-foreground text-base">Pick a meeting type to book a time.</p>
      </div>

      <div className="space-y-4">
        {host.eventTypes.length === 0 && (
          <p className="text-muted-foreground text-center">No event types available yet.</p>
        )}

        {host.eventTypes.map((et, i) => (
          <Link key={et.id} href={`/${username}/${et.slug}`}>
            <Card
              className={cn(
                "card-lift shadow-glass gap-2 rounded-3xl border-l-8 p-8",
                toneAt(i).card,
                toneAt(i).left,
              )}
            >
              <h2 className="text-xl font-semibold">{et.title}</h2>

              <p className="text-muted-foreground flex items-center gap-2">
                <Clock className="size-5" /> {et.duration} min
              </p>

              {et.description && <p className="text-muted-foreground">{et.description}</p>}
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  return (
    <div className="bg-muted/30 flex min-h-screen flex-col items-center px-6 py-16">
      <Suspense fallback={<div className="h-96" />}>
        <Profile params={params} />
      </Suspense>
    </div>
  );
}
