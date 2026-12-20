import Link from "next/link";
import { Clock, Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyScene, GoogleCalendarIcon } from "@/components/empty-art";
import { StatusBadge } from "@/components/status-badge";
import { EVENT_TEMPLATES } from "@/lib/event-templates";

export function EmptyState() {
  return (
    <Card className="items-center gap-8 rounded-3xl border-2 border-dashed p-10 text-center shadow-none md:p-14">
      <div className="relative w-full max-w-sm">
        <EmptyScene className="w-full" />
        <div className="absolute top-0 right-0 grid size-14 place-items-center rounded-2xl bg-white shadow-md ring-1 ring-black/5">
          <GoogleCalendarIcon className="size-8" />
        </div>
      </div>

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

      <div className="w-full space-y-4 border-t pt-8">
        <p className="text-muted-foreground text-base font-medium">Quick start</p>
        <div className="grid gap-4 text-left sm:grid-cols-3">
          {Object.entries(EVENT_TEMPLATES).map(([key, t]) => (
            <Link
              key={key}
              href={`/dashboard/event-types/new?t=${key}`}
              className="card-lift border-foreground/10 bg-background flex flex-col gap-3 rounded-2xl border-2 p-6"
            >
              <StatusBadge icon={<Clock className="size-3.5" />} className="self-start">
                {t.duration} min
              </StatusBadge>
              <p className="text-base font-semibold">{t.name}</p>
              <p className="text-muted-foreground text-base leading-relaxed">{t.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </Card>
  );
}
