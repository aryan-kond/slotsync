"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { createEventType, updateEventType } from "@/app/dashboard/event-types/actions";
import { slugify } from "@/lib/validations/event-type";

type Initial = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  duration: number;
  bufferMinutes: number;
};

type Defaults = { title: string; slug: string; description: string; duration: number };

const DURATIONS = [15, 30, 45, 60];
const BUFFERS = [0, 5, 10, 15, 30];

const fieldClass =
  "w-full border bg-background px-5 text-base outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

export function EventTypeForm({
  initial,
  defaults,
  username,
}: {
  initial?: Initial;
  defaults?: Defaults;
  username: string;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? defaults?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? defaults?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!initial);
  const [description, setDescription] = useState(
    initial?.description ?? defaults?.description ?? "",
  );
  const [duration, setDuration] = useState(initial?.duration ?? defaults?.duration ?? 30);
  const [buffer, setBuffer] = useState(initial?.bufferMinutes ?? 0);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onSubmit() {
    setError(null);
    startTransition(async () => {
      const payload = { title, slug, description, duration, bufferMinutes: buffer };
      const res = initial
        ? await updateEventType(initial.id, payload)
        : await createEventType(payload);
      if (!res.ok) return setError(res.error);
      router.push("/dashboard");
      router.refresh();
    });
  }

  return (
    <Card className="gap-8 rounded-3xl p-8 shadow-sm md:p-10">
      <div className="space-y-2">
        <label className="text-base font-semibold">Event name</label>
        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!slugTouched) setSlug(slugify(e.target.value));
          }}
          placeholder="e.g. 30-min Resume Review"
          className={`${fieldClass} h-12 rounded-full`}
        />
      </div>

      <div className="space-y-2">
        <label className="text-base font-semibold">Link</label>
        <div className="bg-background focus-within:ring-ring/50 flex items-center rounded-full border pl-5 focus-within:ring-[3px]">
          <span className="text-muted-foreground">/{username}/</span>
          <input
            value={slug}
            onChange={(e) => {
              setSlug(slugify(e.target.value));
              setSlugTouched(true);
            }}
            placeholder="resume-review"
            className="h-12 w-full rounded-full bg-transparent pr-5 text-base outline-none"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-base font-semibold">Description (optional)</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          placeholder="What is this meeting about?"
          className={`${fieldClass} rounded-3xl py-3`}
        />
      </div>

      <div className="space-y-3">
        <label className="text-base font-semibold">Duration</label>
        <div className="flex flex-wrap items-center gap-3">
          {DURATIONS.map((d) => (
            <Button
              key={d}
              type="button"
              variant={duration === d ? "default" : "outline"}
              onClick={() => setDuration(d)}
            >
              {d} min
            </Button>
          ))}
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={5}
              max={480}
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="bg-background focus-visible:ring-ring/50 h-12 w-24 rounded-full border px-5 text-base outline-none focus-visible:ring-[3px]"
            />
            <span className="text-muted-foreground">min</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-base font-semibold">Buffer time</label>
        <div className="flex flex-wrap gap-3">
          {BUFFERS.map((b) => (
            <Button
              key={b}
              type="button"
              variant={buffer === b ? "default" : "outline"}
              onClick={() => setBuffer(b)}
            >
              {b === 0 ? "None" : `${b} min`}
            </Button>
          ))}
        </div>
        <p className="text-muted-foreground">
          A gap that stays blocked so meetings never run back-to-back.
        </p>
      </div>

      {error && <p className="text-destructive">{error}</p>}

      <div className="flex gap-3">
        <Button size="lg" onClick={onSubmit} disabled={pending}>
          {pending ? "Saving..." : initial ? "Save changes" : "Create event"}
        </Button>
        <Button size="lg" variant="outline" onClick={() => router.push("/dashboard")}>
          Cancel
        </Button>
      </div>
    </Card>
  );
}
