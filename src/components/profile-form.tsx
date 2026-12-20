"use client";

import { useRef, useState, useTransition } from "react";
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
      setNameMsg(res.ok ? { text: "Saved!", error: false } : { text: res.error, error: true });
    });
  }

  return (
    <Card className="gap-7 rounded-3xl p-8 shadow-sm md:p-10">
      <h2 className="text-xl font-semibold">Account</h2>

      <Field label="Profile photo">
        <div className="flex flex-wrap items-center gap-5 pl-5">
          <Avatar className="size-20">
            <AvatarImage src={image ?? undefined} alt={name} />
            <AvatarFallback className="text-2xl">{name[0]?.toUpperCase() ?? "U"}</AvatarFallback>
          </Avatar>
          <div className="space-y-2">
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
                {photoPending ? "Uploading..." : "Change photo"}
              </Button>
              {image && (
                <Button type="button" variant="ghost" disabled={photoPending} onClick={onRemove}>
                  Remove
                </Button>
              )}
            </div>
            {photoMsg && (
              <p className={photoMsg.error ? "text-destructive" : "text-primary"}>
                {photoMsg.text}
              </p>
            )}
          </div>
        </div>
      </Field>

      <Field label="Name" htmlFor="name">
        <input
          id="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setNameMsg(null);
          }}
          className={inputClass}
        />
      </Field>

      <Field label="Email" htmlFor="email" hint="Your email can't be changed.">
        <input
          id="email"
          value={email}
          disabled
          className={cn(inputClass, "bg-muted/60 text-muted-foreground cursor-not-allowed")}
        />
      </Field>

      <div className="flex items-center gap-4">
        <Button onClick={onSaveName} disabled={namePending || name.trim() === initialName}>
          {namePending ? "Saving..." : "Save"}
        </Button>
        {nameMsg && (
          <span className={nameMsg.error ? "text-destructive" : "text-primary"}>
            {nameMsg.text}
          </span>
        )}
      </div>
    </Card>
  );
}
