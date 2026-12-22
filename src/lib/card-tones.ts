export const TONES = [
  {
    card: "bg-blue-100/70",
    top: "border-t-blue-500",
    left: "border-l-blue-500",
    text: "text-blue-700",
  },
  {
    card: "bg-violet-100/70",
    top: "border-t-violet-500",
    left: "border-l-violet-500",
    text: "text-violet-700",
  },
  {
    card: "bg-teal-100/70",
    top: "border-t-teal-500",
    left: "border-l-teal-500",
    text: "text-teal-700",
  },
  {
    card: "bg-amber-100/70",
    top: "border-t-amber-500",
    left: "border-l-amber-500",
    text: "text-amber-700",
  },
  {
    card: "bg-rose-100/70",
    top: "border-t-rose-500",
    left: "border-l-rose-500",
    text: "text-rose-700",
  },
  {
    card: "bg-emerald-100/70",
    top: "border-t-emerald-500",
    left: "border-l-emerald-500",
    text: "text-emerald-700",
  },
] as const;

export const toneAt = (i: number) => TONES[i % TONES.length];
