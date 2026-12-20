import Link from "next/link";
import { CalendarCheck, Globe, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/logo";
import { navLinkBase } from "@/lib/nav-styles";
import { cn } from "@/lib/utils";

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
      <header className="px-4 pt-4 md:px-6">
        <div className="bg-background/90 mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border pr-3 pl-6 shadow-sm backdrop-blur">
          <Logo />
          <nav className="hidden md:block">
            <a href="#features" className={cn(navLinkBase, "text-muted-foreground")}>
              Features
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className={buttonVariants({ variant: "ghost" })}>
              Log in
            </Link>
            <Link href="/signup" className={buttonVariants()}>
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="py-20 md:py-28">
          <h1 className="max-w-3xl text-5xl leading-[1.1] font-semibold tracking-tight md:text-6xl">
            Easy scheduling ahead
          </h1>
          <p className="text-muted-foreground mt-6 max-w-xl text-lg md:text-xl">
            Share one link. Let people book a call with you in a couple of clicks. No more &quot;are
            you free Tuesday?&quot; back-and-forth.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/signup" className={buttonVariants()}>
              Sign up free
            </Link>
            <Link href="#features" className={buttonVariants({ variant: "outline" })}>
              See features
            </Link>
          </div>
          <p className="text-muted-foreground mt-4 text-sm">No credit card required</p>
        </section>

        <section id="features" className="grid gap-6 pb-24 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="gap-3 rounded-3xl p-8 shadow-sm">
              <Icon className="text-primary size-7" />
              <h3 className="text-base font-semibold">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </Card>
          ))}
        </section>
      </main>

      <footer className="border-t">
        <div className="text-muted-foreground mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-8">
          <Logo />
          <span>Built with Next.js, Prisma and Neon</span>
        </div>
      </footer>
    </div>
  );
}
