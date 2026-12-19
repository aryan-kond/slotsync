"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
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
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  async function copyLink() {
    await navigator.clipboard.writeText(`${window.location.origin}/${username}/${eventType.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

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
        "border-t-primary gap-4 rounded-3xl border-t-8 p-8 shadow-sm",
        !active && "opacity-60",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold">{eventType.title}</h3>
        <Switch
          checked={active}
          onCheckedChange={onToggle}
          disabled={pending}
          aria-label="Toggle active"
        />
      </div>
      <div className="text-muted-foreground">
        <p>
          {eventType.duration} min
          {eventType.bufferMinutes > 0 && ` · ${eventType.bufferMinutes} min buffer`}
        </p>
        <p className="truncate">
          /{username}/{eventType.slug}
        </p>
      </div>

      {confirming ? (
        <div className="space-y-3">
          <p className="text-destructive text-sm">This also deletes its bookings. Sure?</p>
          <div className="flex gap-3">
            <Button
              variant="destructive"
              disabled={pending}
              onClick={() =>
                startTransition(async () => void (await deleteEventType(eventType.id)))
              }
            >
              Yes, delete
            </Button>
            <Button variant="outline" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={copyLink}>
            {copied ? "Copied!" : "Copy link"}
          </Button>
          <Link
            href={`/dashboard/event-types/${eventType.id}`}
            className={buttonVariants({ variant: "outline" })}
          >
            Edit
          </Link>
          <Button variant="ghost" className="text-destructive" onClick={() => setConfirming(true)}>
            Delete
          </Button>
        </div>
      )}
    </Card>
  );
}
