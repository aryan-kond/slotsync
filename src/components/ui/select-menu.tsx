"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { inputClass } from "@/components/ui/field";
import { cn } from "@/lib/utils";

export type SelectOption = { value: string; label: string };

export function SelectMenu({
  value,
  onChange,
  options,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [up, setUp] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);

  const selected = options.find((o) => o.value === value);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? options.filter((o) => o.label.toLowerCase().includes(q)) : options;
  }, [options, query]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open && list.current && selectedRef.current) {
      list.current.scrollTop = selectedRef.current.offsetTop - list.current.clientHeight / 2;
    }
  }, [open]);

  function toggle() {
    if (!open && root.current) {
      const r = root.current.getBoundingClientRect();
      setUp(window.innerHeight - r.bottom < 340 && r.top > 340);
    }
    setQuery("");
    setOpen((o) => !o);
  }

  function pick(v: string) {
    onChange(v);
    setOpen(false);
  }

  return (
    <div ref={root} className={cn("relative", className)}>
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(inputClass, "flex items-center justify-between gap-3 text-left")}
      >
        <span className="truncate">{selected?.label ?? value}</span>
        <ChevronDown
          className={cn(
            "text-muted-foreground size-5 shrink-0 transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <div
          className={cn(
            "border-foreground/10 absolute left-0 z-50 w-full min-w-64 rounded-3xl border bg-white p-2 shadow-xl",
            up ? "bottom-full mb-2" : "top-full mt-2",
          )}
        >
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && filtered[0]) {
                e.preventDefault();
                pick(filtered[0].value);
              }
            }}
            placeholder="Search"
            aria-label="Search options"
            className="bg-muted h-10 w-full rounded-full px-4 outline-none"
          />
          <div ref={list} role="listbox" className="relative mt-2 max-h-64 overflow-y-auto">
            {filtered.length === 0 && <p className="text-muted-foreground px-4 py-3">No matches</p>}
            {filtered.map((o) => {
              const isSelected = o.value === value;
              return (
                <button
                  key={o.value}
                  ref={isSelected ? selectedRef : undefined}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => pick(o.value)}
                  className={cn(
                    "hover:bg-primary/10 block w-full truncate rounded-full px-4 py-2 text-left transition-colors",
                    isSelected ? "font-bold" : "font-normal",
                  )}
                >
                  {o.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
