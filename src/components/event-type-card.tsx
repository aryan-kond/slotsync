"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Clock } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { CopyLink } from "@/components/copy-link";
import { deleteEventType, toggleEventType } from "@/app/dashboard/event-types/actions";
import { cn } from "@/lib/utils";

type Props = {
  username: string;
  eventType: {
    id: string;
    title: string;
    slug: string;
    duration: number;
    bufferMinutes: number;
    active: boolean;
  };
};

export function EventTypeCard({ username, eventType }: Props) {
  const [active, setActive] = useState(eventType.active);
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();
  const path = `/${username}/${eventType.slug}`;

  function onToggle(value: boolean) {
    setActive(value);
    startTransition(async () => {
      const res = await toggleEventType(eventType.id, value);
      if (!res.ok) setActive(!value);
    });
  }

  return (
    <Card
      className={cn(
        "card-lift shadow-glass gap-5 rounded-3xl border-t-4 p-6",
        !active && "opacity-60",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg leading-snug font-semibold">{eventType.title}</h3>
        <Switch
          checked={active}
          onCheckedChange={onToggle}
          disabled={pending}
          aria-label="Toggle active"
        />
      </div>

      <p className="text-muted-foreground flex items-center gap-2">
        <Clock className="size-4" />
        {eventType.duration} min
        {eventType.bufferMinutes > 0 && ` · ${eventType.bufferMinutes} min buffer`}
      </p>

      <CopyLink path={path} label={path} className="text-base" />

      {confirming ? (
        <div className="space-y-3">
          <p className="text-destructive text-base">This also deletes its bookings. Sure?</p>
          <div className="flex gap-3">
            <Button
              className="min-w-0 flex-1"
              variant="destructive"
              disabled={pending}
              onClick={() =>
                startTransition(async () => void (await deleteEventType(eventType.id)))
              }
            >
              Delete
            </Button>
            <Button
              className="min-w-0 flex-1"
              variant="outline"
              onClick={() => setConfirming(false)}
            >
              Keep
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-3">
          <Link
            href={path}
            target="_blank"
            className={buttonVariants({ variant: "outline", className: "min-w-0 flex-1" })}
          >
            View
          </Link>
          <Link
            href={`/dashboard/event-types/${eventType.id}`}
            className={buttonVariants({ variant: "outline", className: "min-w-0 flex-1" })}
          >
            Edit
          </Link>
          <Button
            variant="ghost"
            className="text-destructive min-w-0 flex-1"
            onClick={() => setConfirming(true)}
          >
            Delete
          </Button>
        </div>
      )}
    </Card>
  );
}
