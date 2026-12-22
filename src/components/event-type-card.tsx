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
  const compact = "min-w-0 flex-1 px-3";

  function onToggle(value: boolean) {
    setActive(value);
    startTransition(async () => {
      const res = await toggleEventType(eventType.id, value);
      if (!res.ok) setActive(!value);
    });
  }

  return (
    <Card className={cn("gap-5 px-6 pt-10 pb-6", !active && "opacity-60")}>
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
        <Clock className="text-primary size-4" />
        {eventType.duration} min
        {eventType.bufferMinutes > 0 && ` · ${eventType.bufferMinutes} min buffer`}
      </p>

      <CopyLink path={path} label={path} />

      {confirming ? (
        <div className="space-y-3">
          <p className="text-destructive">This also deletes its bookings. Sure?</p>
          <div className="flex gap-3">
            <Button
              variant="destructive"
              className={compact}
              disabled={pending}
              onClick={() =>
                startTransition(async () => void (await deleteEventType(eventType.id)))
              }
            >
              Delete
            </Button>
            <Button variant="outline" className={compact} onClick={() => setConfirming(false)}>
              Keep
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex gap-3">
          <Link
            href={path}
            target="_blank"
            className={buttonVariants({ variant: "outline", className: compact })}
          >
            View
          </Link>
          <Link
            href={`/dashboard/event-types/${eventType.id}`}
            className={buttonVariants({ variant: "outline", className: compact })}
          >
            Edit
          </Link>
          <Button variant="danger" className={compact} onClick={() => setConfirming(true)}>
            Delete
          </Button>
        </div>
      )}
    </Card>
  );
}
