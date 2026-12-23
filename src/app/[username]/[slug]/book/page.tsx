import { Suspense } from "react";
import { PageLoader } from "@/components/page-loader";
import { notFound, redirect } from "next/navigation";
import { formatInTimeZone } from "date-fns-tz";
import { BookingForm } from "@/components/booking-form";
import { getBookingPageData } from "@/lib/booking-data";
import { isValidTimezone } from "@/lib/validations/availability";

type Params = Promise<{ username: string; slug: string }>;
type Search = Promise<{ [key: string]: string | string[] | undefined }>;

async function Loader({ params, searchParams }: { params: Params; searchParams: Search }) {
  const { username, slug } = await params;
  const { start, tz } = await searchParams;

  const data = await getBookingPageData(username, slug);
  if (!data) notFound();

  const startDate = new Date(typeof start === "string" ? start : "");
  if (Number.isNaN(startDate.getTime()) || !data.slots.includes(startDate.toISOString())) {
    redirect(`/${username}/${slug}`);
  }

  const timezone = typeof tz === "string" && isValidTimezone(tz) ? tz : "UTC";
  const endDate = new Date(startDate.getTime() + data.eventType.duration * 60_000);
  const whenLabel = `${formatInTimeZone(startDate, timezone, "h:mmaaa")} – ${formatInTimeZone(
    endDate,
    timezone,
    "h:mmaaa",
  )}, ${formatInTimeZone(startDate, timezone, "EEEE, MMMM d, yyyy")}`;

  return (
    <BookingForm
      username={username}
      slug={slug}
      start={startDate.toISOString()}
      timezone={timezone}
      hostName={data.host.name ?? username}
      title={data.eventType.title}
      duration={data.eventType.duration}
      whenLabel={whenLabel}
    />
  );
}

export default function BookPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: Search;
}) {
  return (
    <div className="bg-muted/30 flex min-h-screen flex-col items-center px-6 py-12">
      <Suspense fallback={<PageLoader />}>
        <Loader params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
