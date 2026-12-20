"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyLink({
  path,
  label,
  className,
}: {
  path: string;
  label: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(`${window.location.origin}${path}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={copy}
      title="Copy link"
      className={cn(
        "group text-primary inline-flex max-w-full items-center gap-2 text-left font-mono",
        className,
      )}
    >
      <span className="decoration-primary/40 group-hover:decoration-primary truncate underline underline-offset-4 transition-colors">
        {label}
      </span>
      {copied ? (
        <Check className="size-4 shrink-0 text-emerald-600" />
      ) : (
        <Copy className="text-muted-foreground group-hover:text-primary size-4 shrink-0 transition-colors" />
      )}
    </button>
  );
}
