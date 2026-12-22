import Link from "next/link";
import { Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, MacDots } from "@/components/ui/card";
import { EmptyScene } from "@/components/empty-art";
import { EVENT_TEMPLATES } from "@/lib/event-templates";

export function EmptyState() {
  return (
    <Card className="items-center gap-8 px-8 pt-12 pb-10 text-center md:px-14">
      <EmptyScene className="w-full max-w-xl" />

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
          {Object.entries(EVENT_TEMPLATES).map(([key, t]) => (
            <Link
              key={key}
              href={`/dashboard/event-types/new?t=${key}`}
              className="card-hover border-foreground/10 relative flex flex-col gap-2 rounded-2xl border bg-white px-6 pt-10 pb-6 shadow-sm"
            >
              <MacDots />
              <p className="text-primary font-semibold">{t.duration} min</p>
              <p className="text-lg font-semibold">{t.name}</p>
              <p className="text-muted-foreground leading-relaxed">{t.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </Card>
  );
}
