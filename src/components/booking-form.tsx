"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { createBooking } from "@/app/[username]/[slug]/actions";

type Props = {
  username: string;
  slug: string;
  start: string;
  timezone: string;
  hostName: string;
  title: string;
  duration: number;
  whenLabel: string;
};

const fieldClass =
  "w-full border bg-background px-5 text-base outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

export function BookingForm({
  username,
  slug,
  start,
  timezone,
  hostName,
  title,
  duration,
  whenLabel,
}: Props) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [slotTaken, setSlotTaken] = useState(false);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await createBooking({ username, slug, start, timezone, name, email, notes });
      if (res.ok) return router.push(`/booking/${res.id}`);
      setError(res.error);
      setSlotTaken(!!res.slotTaken);
    });
  }

  return (
    <Card className="shadow-glass grid w-full max-w-4xl gap-0 overflow-hidden rounded-3xl p-0 md:grid-cols-[20rem_1fr]">
      <div className="space-y-4 border-b p-8 md:border-r md:border-b-0">
        <Link
          href={`/${username}/${slug}`}
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2"
        >
          <ArrowLeft className="size-5" /> Back
        </Link>
        <p className="text-muted-foreground pt-2 text-base">{hostName}</p>
        <h1 className="text-3xl leading-tight font-semibold">{title}</h1>
        <p className="text-muted-foreground flex items-center gap-2">
          <Clock className="size-5 shrink-0" /> {duration} min
        </p>
        <p className="text-primary flex items-start gap-2 font-semibold">
          <CalendarDays className="mt-0.5 size-5 shrink-0" /> {whenLabel}
        </p>
        <p className="text-muted-foreground flex items-center gap-2">
          <Globe className="size-5 shrink-0" /> {timezone.replace(/_/g, " ")}
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6 p-8">
        <h2 className="text-xl font-semibold">Your details</h2>

        <div className="space-y-2">
          <label htmlFor="name" className="text-base font-semibold">
            Name
          </label>
          <input
            id="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`${fieldClass} h-12 rounded-full`}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-base font-semibold">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`${fieldClass} h-12 rounded-full`}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="notes" className="text-base font-semibold">
            Anything to share before the meeting?{" "}
            <span className="text-muted-foreground font-normal">(optional)</span>
          </label>
          <textarea
            id="notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className={`${fieldClass} rounded-3xl py-3`}
          />
        </div>

        {error && (
          <p className="text-destructive">
            {error}{" "}
            {slotTaken && (
              <Link href={`/${username}/${slug}`} className="font-semibold underline">
                Pick another time
              </Link>
            )}
          </p>
        )}

        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Scheduling..." : "Schedule event"}
        </Button>
      </form>
    </Card>
  );
}
