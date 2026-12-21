"use client";

import { useState, useTransition } from "react";
import { Card } from "@/components/ui/card";
import { prefixInputClass, prefixWrapperClass } from "@/components/ui/field";
import { FormActions, SettingsRow } from "@/components/settings-row";
import { updateUsername } from "@/app/dashboard/settings/actions";

export function UsernameForm({ initial, host }: { initial: string; host: string }) {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(initial);
  const [username, setUsername] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onSave() {
    setError(null);
    startTransition(async () => {
      const res = await updateUsername(username);
      if (res.ok) {
        setSaved(res.username);
        setUsername(res.username);
        setEditing(false);
      } else {
        setError(res.error);
      }
    });
  }

  function onCancel() {
    setEditing(false);
    setUsername(saved);
    setError(null);
  }

  return (
    <Card className="gap-0 rounded-3xl bg-white/70 p-8 md:p-10">
      <h2 className="pb-6 text-xl font-semibold">Booking link</h2>
      <div className="border-foreground/10 border-t">
        <SettingsRow
          label="Link"
          value={
            <span className="font-mono">
              {host}/{saved}
            </span>
          }
          editing={editing}
          onEdit={() => setEditing(true)}
        >
          <div className={prefixWrapperClass}>
            <span className="text-muted-foreground">{host}/</span>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
              aria-label="Booking link"
              className={prefixInputClass}
            />
          </div>
          {error ? (
            <p className="text-destructive mt-2 pl-5">{error}</p>
          ) : (
            <p className="text-muted-foreground mt-2 pl-5">
              Changing this breaks links you&apos;ve already shared.
            </p>
          )}
          <FormActions onSave={onSave} onCancel={onCancel} pending={pending} />
        </SettingsRow>
      </div>
    </Card>
  );
}
