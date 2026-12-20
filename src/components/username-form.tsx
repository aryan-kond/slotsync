"use client";

import { useState, useTransition } from "react";
import { Check, Link2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, prefixInputClass, prefixWrapperClass } from "@/components/ui/field";
import { updateUsername } from "@/app/dashboard/settings/actions";

export function UsernameForm({ initial, host }: { initial: string; host: string }) {
  const [username, setUsername] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);
  const [pending, startTransition] = useTransition();

  function onSave() {
    startTransition(async () => {
      const res = await updateUsername(username);
      if (res.ok) {
        setSaved(res.username);
        setUsername(res.username);
        setMessage({ text: "Saved!", error: false });
      } else {
        setMessage({ text: res.error, error: true });
      }
    });
  }

  return (
    <Card className="gap-0 overflow-hidden rounded-3xl p-0 shadow-sm">
      <div className="space-y-7 p-8 md:p-10">
        <div className="flex items-center gap-3">
          <span className="bg-primary/10 text-primary grid size-10 place-items-center rounded-full">
            <Link2 className="size-5" />
          </span>
          <h2 className="text-xl font-semibold">Booking link</h2>
        </div>

        <Field
          label="Link"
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
      </div>

      <div className="bg-muted/40 flex flex-wrap items-center justify-between gap-4 border-t px-8 py-5 md:px-10">
        <p
          className={
            message
              ? message.error
                ? "text-destructive"
                : "text-primary"
              : "text-muted-foreground"
          }
        >
          {message?.text ?? "This is the link you share with guests."}
        </p>
        <Button onClick={onSave} disabled={pending || username === saved}>
          {pending ? <LoaderCircle className="animate-spin" /> : <Check />}
          {pending ? "Saving..." : "Save"}
        </Button>
      </div>
    </Card>
  );
}
