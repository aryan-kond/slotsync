import Link from "next/link";
import { CalendarCheck, Globe, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: CalendarCheck,
    title: "Only your free times",
    text: "Set your hours and buffers. Guests see just the slots that work.",
  },
  {
    icon: Globe,
    title: "Timezone magic",
    text: "Slots show in the visitor's local time. No IST vs EST math.",
  },
  {
    icon: ShieldCheck,
    title: "No double bookings",
    text: "Once a slot is taken, it's locked. Nobody can grab it twice.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-primary text-2xl font-bold">SlotSync</span>
        <nav className="flex items-center gap-3">
          <Link href="/login" className={buttonVariants({ variant: "ghost" })}>
            Log in
          </Link>
          <Link href="/login" className={buttonVariants()}>
            Get started
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="py-20 md:py-28">
          <h1 className="max-w-3xl text-5xl leading-[1.1] font-bold tracking-tight md:text-7xl">
            Easy scheduling ahead
          </h1>
          <p className="text-muted-foreground mt-6 max-w-xl text-xl">
            Share one link. Let people book a call with you in a couple of clicks. No more &quot;are
            you free Tuesday?&quot; back-and-forth.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/login" className={buttonVariants({ size: "lg" })}>
              Sign up free
            </Link>
            <Link href="#features" className={buttonVariants({ size: "lg", variant: "outline" })}>
              See how it works
            </Link>
          </div>
          <p className="text-muted-foreground mt-4 text-sm">No credit card required</p>
        </section>

        <section id="features" className="grid gap-6 pb-24 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="gap-3 rounded-3xl p-8 shadow-sm">
              <Icon className="text-primary size-8" />
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </Card>
          ))}
        </section>
      </main>

      <footer className="border-t">
        <div className="text-muted-foreground mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-8">
          <span className="text-primary text-xl font-bold">SlotSync</span>
          <span>Built with Next.js, Prisma and Neon</span>
        </div>
      </footer>
    </div>
  );
}
