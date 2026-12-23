import { Suspense } from "react";
import { PageLoader } from "@/components/page-loader";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { ProfileForm } from "@/components/profile-form";
import { UsernameForm } from "@/components/username-form";

async function Loader() {
  const session = await auth();
  if (!session) redirect("/login");
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { username: true, name: true, email: true, image: true, passwordHash: true },
  });
  const host = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/^https?:\/\//, "");

  return (
    <div className="space-y-6">
      <ProfileForm
        initialName={user?.name ?? ""}
        email={user?.email ?? ""}
        initialImage={user?.image ?? null}
        hasPassword={!!user?.passwordHash}
      />
      <UsernameForm initial={user?.username ?? ""} host={host} />
    </div>
  );
}

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
      <Suspense fallback={<PageLoader />}>
        <Loader />
      </Suspense>
    </div>
  );
}
