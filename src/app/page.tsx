import Link from "next/link";
import { CalendarCheck, Globe, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/logo";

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
      <main className="mx-auto max-w-6xl px-6">
        <div className="pt-8">
          <Logo className="h-10" />
        </div>

        <section className="py-16 md:py-24">
          <h1 className="max-w-3xl text-5xl leading-[1.1] font-semibold tracking-tight md:text-6xl">
            Easy scheduling ahead
          </h1>
          <p className="text-muted-foreground mt-6 max-w-xl text-base">
            Share one link. Let people book a call with you in a couple of clicks. No more &quot;are
            you free Tuesday?&quot; back-and-forth.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/signup" className={buttonVariants()}>
              Sign up free
            </Link>
            <Link href="/login" className={buttonVariants({ variant: "outline" })}>
              Log in
            </Link>
          </div>
          <p className="text-muted-foreground mt-4 text-base">No credit card required</p>
        </section>

        <section className="grid gap-6 pb-24 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="card-lift shadow-glass gap-3 rounded-3xl p-8">
              <Icon className="text-primary size-7" />
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </Card>
          ))}
        </section>
      </main>

      <footer className="border-foreground/10 border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-8">
          <Logo />
          <p className="text-muted-foreground">Scheduling without the back-and-forth.</p>
        </div>
      </footer>
    </div>
  );
}
