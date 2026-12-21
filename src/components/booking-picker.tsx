"use client";

import { useMemo, useState, useSyncExternalStore, useTransition } from "react";
import { rescheduleBooking } from "@/app/dashboard/bookings/actions";
import { useRouter } from "next/navigation";
import { formatInTimeZone } from "date-fns-tz";
import { ChevronLeft, ChevronRight, Clock, Globe } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Props = {
  username: string;
  slug: string;
  hostName: string;
  hostImage: string | null;
  title: string;
  description: string | null;
  duration: number;
  slots: string[]; // ISO strings in UTC
  rescheduleId?: string;
};

const noopSubscribe = () => () => {};
const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const pad = (n: number) => String(n).padStart(2, "0");

export function BookingPicker({
  username,
  slug,
  hostName,
  hostImage,
  title,
  description,
  duration,
  slots,
  rescheduleId,
}: Props) {
  const router = useRouter();

  // Browser-only values, safe for server rendering
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const detectedTz = useSyncExternalStore(
    noopSubscribe,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    () => "UTC",
  );

  const [tzOverride, setTzOverride] = useState<string | null>(null);
  const [cursor, setCursor] = useState<{ y: number; m: number } | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const tz = tzOverride ?? detectedTz;

  // Group slots by calendar date in the guest's timezone
  const byDate = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const iso of slots) {
      const key = formatInTimeZone(iso, tz, "yyyy-MM-dd");
      const list = map.get(key);
      if (list) list.push(iso);
      else map.set(key, [iso]);
    }
    return map;
  }, [slots, tz]);

  const zones = useMemo(() => {
    if (!mounted) return [];
    const list = Intl.supportedValuesOf("timeZone");
    return list.includes(tz) ? list : [tz, ...list];
  }, [mounted, tz]);

  if (!mounted) return <Card className="shadow-glass h-[34rem] w-full max-w-5xl rounded-3xl" />;

  const dates = [...byDate.keys()].sort();
  const monthIndex = (date: string) => Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7)) - 1;
  const first = dates[0];
  const last = dates[dates.length - 1];
  const view =
    cursor ?? (first ? { y: Number(first.slice(0, 4)), m: Number(first.slice(5, 7)) - 1 } : null);

  const canPrev = !!view && !!first && view.y * 12 + view.m > monthIndex(first);
  const canNext = !!view && !!last && view.y * 12 + view.m < monthIndex(last);
  const shiftMonth = (delta: number) => {
    if (!view) return;
    const idx = view.y * 12 + view.m + delta;
    setCursor({ y: Math.floor(idx / 12), m: idx % 12 });
  };

  const cells: (string | null)[] = [];
  if (view) {
    const startDow = new Date(Date.UTC(view.y, view.m, 1)).getUTCDay();
    const daysInMonth = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
    for (let i = 0; i < startDow; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(`${view.y}-${pad(view.m + 1)}-${pad(d)}`);
  }

  const daySlots = selectedDate ? (byDate.get(selectedDate) ?? []) : [];

  function confirm(iso: string) {
    if (!rescheduleId) {
      router.push(
        `/${username}/${slug}/book?start=${encodeURIComponent(iso)}&tz=${encodeURIComponent(tz)}`,
      );
      return;
    }
    setError(null);
    startTransition(async () => {
      const res = await rescheduleBooking(rescheduleId, iso);
      if (res.ok) {
        router.push("/dashboard/bookings");
        router.refresh();
      } else {
        setError(res.error);
      }
    });
  }

  return (
    <Card
      className={cn(
        "shadow-glass grid w-full gap-0 overflow-hidden rounded-3xl p-0",
        selectedDate
          ? "max-w-6xl md:grid-cols-[18rem_1fr_17rem]"
          : "max-w-4xl md:grid-cols-[18rem_1fr]",
      )}
    >
      {/* Host + event info */}
      <div className="space-y-4 border-b p-8 md:border-r md:border-b-0">
        <Avatar className="size-14">
          <AvatarImage src={hostImage ?? undefined} alt={hostName} />
          <AvatarFallback>{hostName[0]?.toUpperCase()}</AvatarFallback>
        </Avatar>
        <p className="text-muted-foreground text-base">{hostName}</p>
        <h1 className="text-3xl leading-tight font-semibold">{title}</h1>
        <p className="text-muted-foreground flex items-center gap-2">
          <Clock className="size-5" /> {duration} min
        </p>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>

      {/* Calendar */}
      <div className="p-8">
        <h2 className="mb-6 text-xl font-semibold">Select a Date &amp; Time</h2>

        {!view ? (
          <p className="text-muted-foreground py-16 text-center text-base">
            No available times right now. Check back soon!
          </p>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                disabled={!canPrev}
                onClick={() => shiftMonth(-1)}
                aria-label="Previous month"
              >
                <ChevronLeft />
              </Button>
              <span className="min-w-40 text-center text-base font-semibold">
                {new Date(Date.UTC(view.y, view.m, 1)).toLocaleString("en-US", {
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </span>
              <Button
                variant="ghost"
                size="icon"
                disabled={!canNext}
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
              >
                <ChevronRight />
              </Button>
            </div>

            <div className="grid grid-cols-7 gap-y-2 text-center">
              {WEEKDAYS.map((w) => (
                <span
                  key={w}
                  className="text-muted-foreground pb-2 text-base font-semibold tracking-wide"
                >
                  {w}
                </span>
              ))}
              {cells.map((date, i) => {
                if (!date) return <span key={`blank-${i}`} />;
                const available = byDate.has(date);
                const selected = date === selectedDate;
                return (
                  <button
                    key={date}
                    disabled={!available}
                    onClick={() => {
                      setSelectedDate(date);
                      setSelectedSlot(null);
                    }}
                    className={cn(
                      "mx-auto grid size-11 place-items-center rounded-full text-base transition-colors",
                      selected
                        ? "bg-primary text-primary-foreground font-semibold"
                        : available
                          ? "bg-primary/10 text-primary hover:bg-primary/20 font-semibold"
                          : "text-muted-foreground/50",
                    )}
                  >
                    {Number(date.slice(8))}
                  </button>
                );
              })}
            </div>
          </>
        )}

        <div className="mt-8 space-y-2">
          <p className="font-semibold">Time zone</p>
          <div className="flex items-center gap-2">
            <Globe className="text-muted-foreground size-5" />
            <select
              value={tz}
              onChange={(e) => {
                setTzOverride(e.target.value);
                setSelectedDate(null);
                setSelectedSlot(null);
              }}
              className="bg-background focus-visible:ring-ring/50 h-12 w-full max-w-xs rounded-full border px-5 text-base outline-none focus-visible:ring-[3px]"
            >
              {zones.map((z) => (
                <option key={z} value={z}>
                  {z.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Time slots */}
      {selectedDate && daySlots.length > 0 && (
        <div className="border-t p-8 md:border-t-0 md:border-l">
          <h3 className="mb-4 text-base font-semibold">
            {formatInTimeZone(daySlots[0], tz, "EEEE, MMMM d")}
          </h3>
          <div className="flex max-h-[26rem] flex-col gap-3 overflow-y-auto pr-1">
            {daySlots.map((iso) => {
              const label = formatInTimeZone(iso, tz, "h:mmaaa");
              return selectedSlot === iso ? (
                <div key={iso} className="flex gap-2">
                  <div className="bg-foreground/75 grid h-12 flex-1 place-items-center rounded-full font-semibold text-white">
                    {label}
                  </div>
                  {error && <p className="text-destructive mt-4">{error}</p>}
                  <Button
                    className="min-w-0 flex-1"
                    disabled={pending}
                    onClick={() => confirm(iso)}
                  >
                    {pending ? "Saving..." : "Confirm"}
                  </Button>
                </div>
              ) : (
                <Button
                  key={iso}
                  variant="outline"
                  className="border-primary text-primary w-full font-semibold"
                  onClick={() => setSelectedSlot(iso)}
                >
                  {label}
                </Button>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
}
