"use client";

import { useMemo, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { saveAvailability } from "@/app/dashboard/availability/actions";
import type { DayInput } from "@/lib/validations/availability";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DISPLAY_ORDER = [1, 2, 3, 4, 5, 6, 0]; // Monday first

const inputClass =
  "h-12 rounded-full border bg-background px-5 text-base outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

export function AvailabilityForm({
  initialTimezone,
  initialDays,
}: {
  initialTimezone: string;
  initialDays: DayInput[];
}) {
  const [timezone, setTimezone] = useState(initialTimezone);
  const [days, setDays] = useState(initialDays);
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);
  const [pending, startTransition] = useTransition();

  const zones = useMemo(() => {
    const list = Intl.supportedValuesOf("timeZone");
    return list.includes(timezone) ? list : [timezone, ...list];
  }, [timezone]);

  function updateDay(dayOfWeek: number, patch: Partial<DayInput>) {
    setDays((prev) => prev.map((d) => (d.dayOfWeek === dayOfWeek ? { ...d, ...patch } : d)));
    setMessage(null);
  }

  function onSave() {
    startTransition(async () => {
      const res = await saveAvailability({ timezone, days });
      setMessage(res.ok ? { text: "Saved!", error: false } : { text: res.error, error: true });
    });
  }

  return (
    <div className="space-y-8">
      <Card className="gap-4 rounded-3xl p-8 shadow-sm">
        <h2 className="text-xl font-semibold">Your timezone</h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            value={timezone}
            onChange={(e) => {
              setTimezone(e.target.value);
              setMessage(null);
            }}
            className={`${inputClass} w-full sm:max-w-md`}
          >
            {zones.map((z) => (
              <option key={z} value={z}>
                {z.replace(/_/g, " ")}
              </option>
            ))}
          </select>
          <Button
            type="button"
            variant="outline"
            onClick={() => setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone)}
          >
            Use my device timezone
          </Button>
        </div>
      </Card>

      <Card className="gap-2 rounded-3xl p-8 shadow-sm">
        <h2 className="mb-2 text-xl font-semibold">Weekly hours</h2>
        {DISPLAY_ORDER.map((dow) => {
          const day = days.find((d) => d.dayOfWeek === dow)!;
          return (
            <div
              key={dow}
              className="flex flex-wrap items-center gap-4 border-b py-4 last:border-b-0"
            >
              <div className="flex w-44 items-center gap-4">
                <Switch
                  checked={day.enabled}
                  onCheckedChange={(v) => updateDay(dow, { enabled: v })}
                  aria-label={`Toggle ${DAY_NAMES[dow]}`}
                />
                <span className="text-lg font-medium">{DAY_NAMES[dow]}</span>
              </div>
              {day.enabled ? (
                <div className="flex items-center gap-3">
                  <input
                    type="time"
                    value={day.start}
                    onChange={(e) => updateDay(dow, { start: e.target.value })}
                    className={inputClass}
                  />
                  <span className="text-muted-foreground">to</span>
                  <input
                    type="time"
                    value={day.end}
                    onChange={(e) => updateDay(dow, { end: e.target.value })}
                    className={inputClass}
                  />
                </div>
              ) : (
                <span className="text-muted-foreground">Unavailable</span>
              )}
            </div>
          );
        })}
      </Card>

      <div className="flex items-center gap-4">
        <Button size="lg" onClick={onSave} disabled={pending}>
          {pending ? "Saving..." : "Save changes"}
        </Button>
        {message && (
          <span className={message.error ? "text-destructive" : "text-primary"}>
            {message.text}
          </span>
        )}
      </div>
    </div>
  );
}
