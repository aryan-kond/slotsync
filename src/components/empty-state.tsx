import Link from "next/link";
import { Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyIllustration, GoogleCalendarIcon } from "@/components/empty-art";
import { EVENT_TEMPLATES } from "@/lib/event-templates";

export function EmptyState() {
  return (
    <Card className="items-center gap-8 rounded-3xl border-2 border-dashed p-10 text-center shadow-none md:p-14">
      <div className="relative w-60">
        <EmptyIllustration className="w-full" />
        <div className="absolute top-2 -right-3 grid size-14 place-items-center rounded-2xl bg-white shadow-md ring-1 ring-black/5">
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
        <p className="text-muted-foreground text-sm font-medium">Quick start</p>
        <div className="grid gap-4 text-left sm:grid-cols-3">
          {Object.entries(EVENT_TEMPLATES).map(([key, t]) => (
            <Link
              key={key}
              href={`/dashboard/event-types/new?t=${key}`}
              className="group hover:border-primary space-y-3 rounded-2xl border-2 p-5 transition-colors"
            >
              <span className="bg-primary/10 text-primary inline-block rounded-full px-3 py-1 text-sm font-medium">
                {t.duration} min
              </span>
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-muted-foreground text-sm">{t.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Card>
  );
}
