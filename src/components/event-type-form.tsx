"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Field,
  inputClass,
  prefixInputClass,
  prefixWrapperClass,
  textareaClass,
} from "@/components/ui/field";
import { createEventType, updateEventType } from "@/app/dashboard/event-types/actions";
import { slugify } from "@/lib/validations/event-type";
import { cn } from "@/lib/utils";

type Initial = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  duration: number;
  bufferMinutes: number;
};
type Defaults = { title: string; slug: string; description: string; duration: number };
type Tile = { value: number; top: string; bottom: string };

const DURATIONS: Tile[] = [
  { value: 15, top: "15", bottom: "min" },
  { value: 30, top: "30", bottom: "min" },
  { value: 45, top: "45", bottom: "min" },
  { value: 60, top: "1", bottom: "hour" },
];
const BUFFERS: Tile[] = [
  { value: 0, top: "None", bottom: "no gap" },
  { value: 5, top: "5", bottom: "min" },
  { value: 10, top: "10", bottom: "min" },
  { value: 15, top: "15", bottom: "min" },
  { value: 30, top: "30", bottom: "min" },
];

function TileGroup({
  tiles,
  value,
  custom,
  onPick,
  onCustom,
  className,
}: {
  tiles: Tile[];
  value: number;
  custom: boolean;
  onPick: (v: number) => void;
  onCustom: () => void;
  className: string;
}) {
  const base =
    "flex flex-col items-center justify-center rounded-2xl border-2 px-2 py-3 transition-all duration-200 hover:-translate-y-0.5";
  const on = "border-primary bg-primary/5 text-primary shadow-glass";
  const off = "border-foreground/15";

  return (
    <div className={cn("grid gap-3", className)}>
      {tiles.map((t) => (
        <button
          key={t.value}
          type="button"
          aria-pressed={!custom && value === t.value}
          onClick={() => onPick(t.value)}
          className={cn(base, !custom && value === t.value ? on : off)}
        >
          <span className="text-base leading-none font-semibold">{t.top}</span>
          <span className="text-muted-foreground mt-1 text-base">{t.bottom}</span>
        </button>
      ))}
      <button
        type="button"
        aria-pressed={custom}
        onClick={onCustom}
        className={cn(base, custom ? on : off)}
      >
        <span className="text-base leading-none font-semibold">Custom</span>
        <span className="text-muted-foreground mt-1 text-base">minutes</span>
      </button>
    </div>
  );
}

function MinutesInput({
  id,
  value,
  onChange,
  min,
  max,
}: {
  id: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
}) {
  return (
    <div className="relative w-48">
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={cn(inputClass, "pr-20")}
      />
      <span className="text-muted-foreground pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 text-base">
        minutes
      </span>
    </div>
  );
}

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
  const startDuration = initial?.duration ?? defaults?.duration ?? 30;
  const startBuffer = initial?.bufferMinutes ?? 0;

  const [title, setTitle] = useState(initial?.title ?? defaults?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? defaults?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!initial);
  const [description, setDescription] = useState(
    initial?.description ?? defaults?.description ?? "",
  );
  const [duration, setDuration] = useState(startDuration);
  const [durationCustom, setDurationCustom] = useState(
    !DURATIONS.some((t) => t.value === startDuration),
  );
  const [buffer, setBuffer] = useState(startBuffer);
  const [bufferCustom, setBufferCustom] = useState(!BUFFERS.some((t) => t.value === startBuffer));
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
    <Card className="shadow-glass gap-8 rounded-3xl p-8 md:p-10">
      <Field label="Event name" htmlFor="title">
        <input
          id="title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!slugTouched) setSlug(slugify(e.target.value));
          }}
          placeholder="e.g. 30-min Resume Review"
          className={inputClass}
        />
      </Field>

      <Field label="Link" htmlFor="slug">
        <div className={prefixWrapperClass}>
          <span className="text-muted-foreground">/{username}/</span>
          <input
            id="slug"
            value={slug}
            onChange={(e) => {
              setSlug(slugify(e.target.value));
              setSlugTouched(true);
            }}
            placeholder="resume-review"
            className={prefixInputClass}
          />
        </div>
      </Field>

      <Field
        label="Description"
        htmlFor="description"
        hint="Optional. Guests see this on your booking page."
      >
        <textarea
          id="description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What is this meeting about?"
          className={textareaClass}
        />
      </Field>

      <Field label="Duration">
        <div className="space-y-3">
          <TileGroup
            tiles={DURATIONS}
            value={duration}
            custom={durationCustom}
            className="grid-cols-3 sm:grid-cols-5"
            onPick={(v) => {
              setDurationCustom(false);
              setDuration(v);
            }}
            onCustom={() => setDurationCustom(true)}
          />
          {durationCustom && (
            <MinutesInput id="duration" value={duration} onChange={setDuration} min={5} max={480} />
          )}
        </div>
      </Field>

      <Field
        label="Buffer time"
        hint="Free time kept after each meeting so calls never run back-to-back."
      >
        <div className="space-y-3">
          <TileGroup
            tiles={BUFFERS}
            value={buffer}
            custom={bufferCustom}
            className="grid-cols-3 sm:grid-cols-6"
            onPick={(v) => {
              setBufferCustom(false);
              setBuffer(v);
            }}
            onCustom={() => setBufferCustom(true)}
          />
          {bufferCustom && (
            <MinutesInput id="buffer" value={buffer} onChange={setBuffer} min={0} max={120} />
          )}
        </div>
      </Field>

      {error && <p className="text-destructive pl-5">{error}</p>}

      <div className="flex gap-3">
        <Button onClick={onSubmit} disabled={pending}>
          {pending ? "Saving..." : initial ? "Save changes" : "Create event"}
        </Button>
        <Button variant="outline" onClick={() => router.push("/dashboard")}>
          Cancel
        </Button>
      </div>
    </Card>
  );
}
