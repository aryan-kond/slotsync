"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { updateUsername } from "@/app/dashboard/settings/actions";

export function UsernameForm({ initial, host }: { initial: string; host: string }) {
  const [username, setUsername] = useState(initial);
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);
  const [pending, startTransition] = useTransition();

  function onSave() {
    startTransition(async () => {
      const res = await updateUsername(username);
      setMessage(res.ok ? { text: "Saved!", error: false } : { text: res.error, error: true });
    });
  }

  return (
    <Card className="gap-6 rounded-3xl p-8 shadow-sm">
      <div className="space-y-2">
        <label htmlFor="username" className="text-lg font-semibold">
          Your booking link
        </label>
        <div className="bg-background focus-within:ring-ring/50 flex items-center rounded-full border pl-5 focus-within:ring-[3px]">
          <span className="text-muted-foreground">{host}/</span>
          <input
            id="username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""));
              setMessage(null);
            }}
            className="h-12 w-full rounded-full bg-transparent pr-5 text-base outline-none"
          />
        </div>
        <p className="text-muted-foreground">
          Changing this breaks any links you&apos;ve already shared.
        </p>
      </div>
      <div className="flex items-center gap-4">
        <Button size="lg" onClick={onSave} disabled={pending || username === initial}>
          {pending ? "Saving..." : "Save"}
        </Button>
        {message && (
          <span className={message.error ? "text-destructive" : "text-primary"}>
            {message.text}
          </span>
        )}
      </div>
    </Card>
  );
}
