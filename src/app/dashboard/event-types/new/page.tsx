import { Suspense } from "react";
import { PageLoader } from "@/components/page-loader";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { EventTypeForm } from "@/components/event-type-form";
import { EVENT_TEMPLATES, type TemplateKey } from "@/lib/event-templates";

type Search = Promise<{ [key: string]: string | string[] | undefined }>;

async function NewLoader({ searchParams }: { searchParams: Search }) {
  const { t } = await searchParams;
  const tpl =
    typeof t === "string" && t in EVENT_TEMPLATES ? EVENT_TEMPLATES[t as TemplateKey] : undefined;

  const session = await auth();
  if (!session) redirect("/login");
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { username: true },
  });

  return (
    <EventTypeForm
      username={user?.username ?? ""}
      defaults={
        tpl && {
          title: tpl.title,
          slug: tpl.slug,
          description: tpl.description,
          duration: tpl.duration,
        }
      }
    />
  );
}

export default function NewEventTypePage({ searchParams }: { searchParams: Search }) {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <h1 className="text-3xl font-semibold tracking-tight">New event</h1>
      <Suspense fallback={<PageLoader />}>
        <NewLoader searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
