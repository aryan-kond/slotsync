import { Suspense } from "react";
import { PageLoader } from "@/components/page-loader";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingPicker } from "@/components/booking-picker";
import { getBookingPageData } from "@/lib/booking-data";

async function Loader({ params }: { params: Promise<{ username: string; slug: string }> }) {
  const { username, slug } = await params;
  const data = await getBookingPageData(username, slug);

  if (!data) notFound();

  const { host, eventType, slots } = data;

  return (
    <BookingPicker
      username={username}
      slug={slug}
      hostName={host.name ?? username}
      hostImage={host.image}
      title={eventType.title}
      description={eventType.description}
      duration={eventType.duration}
      slots={slots}
    />
  );
}

export default function BookingPage({
  params,
}: {
  params: Promise<{ username: string; slug: string }>;
}) {
  return (
    <div className="bg-muted/30 flex min-h-screen flex-col items-center px-6 py-12">
      <Suspense fallback={<PageLoader />}>
        <Loader params={params} />
      </Suspense>

      <Link
        href="/"
        className="text-muted-foreground mt-8 rounded-full bg-white px-5 py-2 shadow-sm"
      >
        Powered by <span className="text-primary font-semibold">SlotSync</span>
      </Link>
    </div>
  );
}
