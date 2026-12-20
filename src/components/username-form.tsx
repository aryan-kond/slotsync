"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, prefixInputClass, prefixWrapperClass } from "@/components/ui/field";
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
      <Field
        label="Booking link"
        htmlFor="username"
        hint="Changing this breaks links you've already shared."
      >
        <div className={prefixWrapperClass}>
          <span className="text-muted-foreground">{host}/</span>
          <input
            id="username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""));
              setMessage(null);
            }}
            className={prefixInputClass}
          />
        </div>
      </Field>
      <div className="flex items-center gap-4">
        <Button onClick={onSave} disabled={pending || username === initial}>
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
