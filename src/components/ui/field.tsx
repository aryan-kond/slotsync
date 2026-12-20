import { cn } from "@/lib/utils";

export const inputClass =
  "h-12 w-full rounded-full border-2 border-foreground/15 bg-background px-5 text-base outline-none transition-shadow placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15";

export const textareaClass =
  "w-full rounded-3xl border-2 border-foreground/15 bg-background px-5 py-3 text-base outline-none transition-shadow placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15";

// For inputs with a fixed prefix like "slotsync.app/"
export const prefixWrapperClass =
  "flex items-center rounded-full border-2 border-foreground/15 bg-background pl-5 font-mono transition-shadow focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15";
export const prefixInputClass =
  "h-11 w-full rounded-full bg-transparent pr-5 text-base outline-none";

// Labels are indented by the input's padding (pl-5), so they line up with the text inside the rounded box
export function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string | null;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={htmlFor} className="block pl-5 text-base font-semibold">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-destructive pl-5 text-base">{error}</p>
      ) : hint ? (
        <p className="text-muted-foreground pl-5 text-base">{hint}</p>
      ) : null}
    </div>
  );
}
