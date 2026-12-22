import Link from "next/link";
import { Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyScene } from "@/components/empty-art";
import { EVENT_TEMPLATES } from "@/lib/event-templates";
import { toneAt } from "@/lib/card-tones";
import { cn } from "@/lib/utils";

export function EmptyState() {
  return (
    <Card className="border-foreground/20 items-center gap-8 rounded-3xl border-2 border-dashed p-10 text-center shadow-none md:p-14">
      <EmptyScene className="w-full max-w-sm" />

      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight">Create your first event</h2>
        <p className="text-muted-foreground mx-auto max-w-md">
          Set up a meeting type and share one link. Guests get calendar invites that work with
          Google Calendar.
        </p>
      </div>

      <Link href="/dashboard/event-types/new" className={buttonVariants()}>
        <Plus /> New event
      </Link>

      <div className="border-foreground/10 w-full space-y-4 border-t pt-8">
        <p className="text-muted-foreground font-medium">Quick start</p>
        <div className="grid gap-4 text-left sm:grid-cols-3">
          {Object.entries(EVENT_TEMPLATES).map(([key, t], i) => {
            const tone = toneAt(i + 3);
            return (
              <Link
                key={key}
                href={`/dashboard/event-types/new?t=${key}`}
                className={cn(
                  "card-lift shadow-glass flex flex-col gap-2 rounded-2xl border border-t-4 border-white/70 p-6 backdrop-blur-xl",
                  tone.card,
                  tone.top,
                )}
              >
                <p className={cn("font-semibold", tone.text)}>{t.duration} min</p>
                <p className="text-lg font-semibold">{t.name}</p>
                <p className="text-muted-foreground leading-relaxed">{t.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
