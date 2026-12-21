"use client";

import { useRef, useState, useTransition } from "react";
import { Camera, LoaderCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Field, inputClass } from "@/components/ui/field";
import { PasswordInput } from "@/components/password-input";
import { FormActions, SettingsRow } from "@/components/settings-row";
import { changePassword, updateName, uploadAvatar } from "@/app/dashboard/settings/profile-actions";
import { resizeToSquareJpeg } from "@/lib/image";
import { cn } from "@/lib/utils";

export function ProfileForm({
  initialName,
  email,
  initialImage,
  hasPassword,
}: {
  initialName: string;
  email: string;
  initialImage: string | null;
  hasPassword: boolean;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState(initialImage);
  const [photoMsg, setPhotoMsg] = useState<{ text: string; error: boolean } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [photoPending, startPhoto] = useTransition();

  const [editing, setEditing] = useState<"name" | "password" | null>(null);
  const [name, setName] = useState(initialName);
  const [draft, setDraft] = useState(initialName);
  const [nameError, setNameError] = useState<string | null>(null);
  const [hasPwd, setHasPwd] = useState(hasPassword);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [pwdError, setPwdError] = useState<string | null>(null);
  const [pwdNotice, setPwdNotice] = useState(false);
  const [saving, startSave] = useTransition();

  async function handleFile(file: File) {
    if (!file.type.startsWith("image/"))
      return setPhotoMsg({ text: "Choose an image file", error: true });
    try {
      const blob = await resizeToSquareJpeg(file, 256);
      const fd = new FormData();
      fd.append("photo", blob, "avatar.jpg");
      startPhoto(async () => {
        const res = await uploadAvatar(fd);
        if (res.ok) {
          setImage(res.image);
          setPhotoMsg({ text: "Photo updated", error: false });
        } else {
          setPhotoMsg({ text: res.error, error: true });
        }
      });
    } catch {
      setPhotoMsg({ text: "Couldn't read that image", error: true });
    }
  }

  function closeEdit() {
    setEditing(null);
    setDraft(name);
    setNameError(null);
    setPwdError(null);
    setCurrent("");
    setNext("");
    setConfirm("");
  }

  function saveName() {
    setNameError(null);
    startSave(async () => {
      const res = await updateName(draft);
      if (res.ok) {
        setName(draft.trim());
        closeEdit();
      } else {
        setNameError(res.error);
      }
    });
  }

  function savePassword() {
    setPwdError(null);
    startSave(async () => {
      const res = await changePassword({ current, next, confirm });
      if (res.ok) {
        setHasPwd(true);
        setPwdNotice(true);
        closeEdit();
      } else {
        setPwdError(res.error);
      }
    });
  }

  return (
    <Card className="gap-0 rounded-3xl bg-white/70 p-8 md:p-10">
      {/* Photo */}
      <div className="flex flex-col items-center gap-3 pb-8">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) void handleFile(file);
          }}
        />
        <button
          type="button"
          disabled={photoPending}
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) void handleFile(file);
          }}
          aria-label="Change profile photo"
          className={cn(
            "group focus-visible:ring-primary/30 relative rounded-full transition-transform duration-300 outline-none hover:scale-[1.03] focus-visible:ring-4",
            dragging && "scale-105",
          )}
        >
          <Avatar
            className={cn(
              "size-28 shadow-md ring-4 transition-shadow",
              dragging ? "ring-primary" : "ring-white",
            )}
          >
            <AvatarImage src={image ?? undefined} alt={name} />
            <AvatarFallback className="bg-primary/10 text-primary text-3xl font-semibold">
              {name[0]?.toUpperCase() ?? "U"}
            </AvatarFallback>
          </Avatar>
          <span className="absolute inset-0 grid place-items-center rounded-full bg-black/40 font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            Change
          </span>
          <span className="bg-primary absolute right-0 bottom-0 grid size-10 place-items-center rounded-full text-white shadow-md ring-4 ring-white transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
            {photoPending ? (
              <LoaderCircle className="size-5 animate-spin" />
            ) : (
              <Camera className="size-5" />
            )}
          </span>
        </button>
        <p
          className={
            photoMsg
              ? photoMsg.error
                ? "text-destructive"
                : "text-primary"
              : "text-muted-foreground"
          }
        >
          {photoMsg?.text ?? "Click or drop a photo"}
        </p>
      </div>

      {/* Details */}
      <div className="divide-foreground/10 border-foreground/10 divide-y border-t">
        <SettingsRow
          label="Name"
          value={name || "Add your name"}
          editing={editing === "name"}
          onEdit={() => {
            setDraft(name);
            setEditing("name");
          }}
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Name"
            className={inputClass}
          />
          {nameError && <p className="text-destructive mt-2 pl-5">{nameError}</p>}
          <FormActions onSave={saveName} onCancel={closeEdit} pending={saving} />
        </SettingsRow>

        <SettingsRow label="Email" value={email} note="Can't be changed" />

        <SettingsRow
          label="Password"
          value={
            pwdNotice ? (
              <span className="text-primary">Password updated</span>
            ) : hasPwd ? (
              "••••••••"
            ) : (
              "Not set"
            )
          }
          actionLabel={hasPwd ? "Change" : "Set"}
          editing={editing === "password"}
          onEdit={() => {
            setPwdNotice(false);
            setEditing("password");
          }}
        >
          <div className="space-y-5">
            {hasPwd && (
              <Field label="Current password" htmlFor="current-password">
                <PasswordInput
                  id="current-password"
                  value={current}
                  onChange={setCurrent}
                  autoComplete="current-password"
                />
              </Field>
            )}
            <Field
              label="New password"
              htmlFor="new-password"
              hint="At least 8 characters, with a letter and a number."
            >
              <PasswordInput
                id="new-password"
                value={next}
                onChange={setNext}
                autoComplete="new-password"
              />
            </Field>
            <Field label="Confirm password" htmlFor="confirm-password" error={pwdError}>
              <PasswordInput
                id="confirm-password"
                value={confirm}
                onChange={setConfirm}
                autoComplete="new-password"
              />
            </Field>
          </div>
          <FormActions onSave={savePassword} onCancel={closeEdit} pending={saving} />
        </SettingsRow>
      </div>
    </Card>
  );
}
