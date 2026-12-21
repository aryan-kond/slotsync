"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cancelBooking } from "@/app/dashboard/bookings/actions";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";

export type BookingCardData = {
  id: string;
  title: string;
  guestName: string;
  guestEmail: string;
  guestTz: string;
  notes: string | null;
  state: "upcoming" | "done" | "cancelled";
  hostDate: string;
  hostTime: string;
  guestTime: string;
};

export function BookingCard({ b }: { b: BookingCardData }) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const subject = encodeURIComponent(`Your ${b.title} meeting`);

  function onCancel() {
    startTransition(async () => {
      const res = await cancelBooking(b.id);
      if (!res.ok) setError(res.error);
    });
  }

  return (
    <Card
      className={cn(
        "shadow-glass flex-col gap-6 rounded-3xl p-8 md:flex-row md:items-start md:justify-between",
        b.state !== "upcoming" && "opacity-70",
      )}
    >
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xl font-semibold">{b.hostDate}</p>
          {b.state === "upcoming" && <StatusBadge tone="green">Confirmed</StatusBadge>}
          {b.state === "cancelled" && <StatusBadge tone="red">Cancelled</StatusBadge>}
          {b.state === "done" && <StatusBadge tone="slate">Completed</StatusBadge>}
        </div>
        <p className="text-primary font-semibold">{b.hostTime}</p>
        <p className="pt-2 text-base">
          {b.title} with <span className="font-semibold">{b.guestName}</span>
        </p>
        <p className="text-muted-foreground">{b.guestEmail}</p>
        <p className="text-muted-foreground">
          Guest sees: {b.guestTime} ({b.guestTz.replace(/_/g, " ")})
        </p>
        {b.notes && <p className="text-muted-foreground pt-2">&ldquo;{b.notes}&rdquo;</p>}
      </div>

      {b.state === "upcoming" && (
        <div className="space-y-3">
          {confirming ? (
            <>
              <p className="text-destructive text-base">
                Cancel this meeting? The slot opens up again.
              </p>
              <div className="flex gap-3">
                <Button variant="destructive" disabled={pending} onClick={onCancel}>
                  {pending ? "Cancelling..." : "Yes, cancel"}
                </Button>
                <Button variant="outline" onClick={() => setConfirming(false)}>
                  Keep it
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/dashboard/bookings/${b.id}/reschedule`}
                className={buttonVariants({ variant: "outline" })}
              >
                Reschedule
              </Link>
              <a
                href={`mailto:${b.guestEmail}?subject=${subject}`}
                className={buttonVariants({ variant: "outline" })}
              >
                Email guest
              </a>
              <Button
                variant="ghost"
                className="text-destructive"
                onClick={() => setConfirming(true)}
              >
                Cancel
              </Button>
            </div>
          )}
          {error && <p className="text-destructive">{error}</p>}
        </div>
      )}
    </Card>
  );
}
