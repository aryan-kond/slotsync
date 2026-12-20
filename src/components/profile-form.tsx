"use client";

import { useRef, useState, useTransition } from "react";
import { Camera, Check, LoaderCircle, Lock, Mail, Trash2, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, inputClass } from "@/components/ui/field";
import { removeAvatar, updateName, uploadAvatar } from "@/app/dashboard/settings/profile-actions";
import { resizeToSquareJpeg } from "@/lib/image";
import { cn } from "@/lib/utils";

type Msg = { text: string; error: boolean } | null;

export function ProfileForm({
  initialName,
  email,
  initialImage,
}: {
  initialName: string;
  email: string;
  initialImage: string | null;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(initialName);
  const [savedName, setSavedName] = useState(initialName);
  const [image, setImage] = useState(initialImage);
  const [photoMsg, setPhotoMsg] = useState<Msg>(null);
  const [nameMsg, setNameMsg] = useState<Msg>(null);
  const [photoPending, startPhoto] = useTransition();
  const [namePending, startName] = useTransition();

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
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

  function onRemove() {
    startPhoto(async () => {
      const res = await removeAvatar();
      if (res.ok) {
        setImage(null);
        setPhotoMsg({ text: "Photo removed", error: false });
      } else {
        setPhotoMsg({ text: res.error, error: true });
      }
    });
  }

  function onSaveName() {
    startName(async () => {
      const res = await updateName(name);
      if (res.ok) {
        setSavedName(name.trim());
        setNameMsg({ text: "Saved!", error: false });
      } else {
        setNameMsg({ text: res.error, error: true });
      }
    });
  }

  const unchanged = name.trim() === savedName;

  return (
    <Card className="gap-0 overflow-hidden rounded-3xl p-0 shadow-sm">
      {/* Banner */}
      <div className="h-28 bg-gradient-to-r from-[#006bff] via-[#5b7bff] to-[#8f6dfd]" />

      {/* Avatar + photo actions */}
      <div className="px-8 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="-mt-12 flex items-end gap-5">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={photoPending}
              aria-label="Change profile photo"
              className="group relative shrink-0 rounded-full"
            >
              <Avatar className="ring-background size-24 shadow-md ring-4">
                <AvatarImage src={image ?? undefined} alt={savedName} />
                <AvatarFallback className="bg-primary/10 text-primary text-3xl font-semibold">
                  {savedName[0]?.toUpperCase() ?? "U"}
                </AvatarFallback>
              </Avatar>
              <span className="absolute inset-0 grid place-items-center rounded-full bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
                <Camera className="size-6 text-white" />
              </span>
              <span className="bg-primary ring-background absolute -right-1 -bottom-1 grid size-9 place-items-center rounded-full text-white ring-4">
                {photoPending ? (
                  <LoaderCircle className="size-4 animate-spin" />
                ) : (
                  <Camera className="size-4" />
                )}
              </span>
            </button>
            <div className="min-w-0 pb-1">
              <p className="truncate text-xl font-semibold">{savedName || "Your account"}</p>
              <p className="text-muted-foreground truncate">{email}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={onFile}
              className="hidden"
            />
            <Button
              type="button"
              variant="outline"
              disabled={photoPending}
              onClick={() => fileRef.current?.click()}
            >
              <Camera /> Upload photo
            </Button>
            {image && (
              <Button
                type="button"
                variant="ghost"
                className="text-destructive"
                disabled={photoPending}
                onClick={onRemove}
              >
                <Trash2 /> Remove
              </Button>
            )}
          </div>
        </div>

        <p
          className={cn(
            "mt-4",
            photoMsg
              ? photoMsg.error
                ? "text-destructive"
                : "text-primary"
              : "text-muted-foreground",
          )}
        >
          {photoMsg?.text ?? "JPG or PNG. We crop it to a square."}
        </p>
      </div>

      {/* Details */}
      <div className="grid gap-6 p-8 pt-8 md:grid-cols-2 md:p-10 md:pt-8">
        <Field label="Name" htmlFor="name">
          <div className="relative">
            <User className="text-muted-foreground pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2" />
            <input
              id="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setNameMsg(null);
              }}
              className={cn(inputClass, "pl-12")}
            />
          </div>
        </Field>

        <Field label="Email" htmlFor="email">
          <div className="relative">
            <Mail className="text-muted-foreground pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2" />
            <input
              id="email"
              value={email}
              disabled
              className={cn(
                inputClass,
                "bg-muted/60 text-muted-foreground cursor-not-allowed pr-12 pl-12",
              )}
            />
            <Lock className="text-muted-foreground pointer-events-none absolute top-1/2 right-5 size-5 -translate-y-1/2" />
          </div>
        </Field>
      </div>

      {/* Footer */}
      <div className="bg-muted/40 flex flex-wrap items-center justify-between gap-4 border-t px-8 py-5 md:px-10">
        <p
          className={
            nameMsg
              ? nameMsg.error
                ? "text-destructive"
                : "text-primary"
              : "text-muted-foreground"
          }
        >
          {nameMsg?.text ?? "Your name shows on your booking page."}
        </p>
        <Button onClick={onSaveName} disabled={namePending || unchanged}>
          {namePending ? <LoaderCircle className="animate-spin" /> : <Check />}
          {namePending ? "Saving..." : "Save"}
        </Button>
      </div>
    </Card>
  );
}
