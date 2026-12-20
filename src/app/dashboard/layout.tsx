import { Suspense } from "react";
import { DashboardNav } from "@/components/dashboard-nav";
import { Logo } from "@/components/logo";
import { UserMenu } from "@/components/user-menu";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-muted/30 min-h-screen">
      <header className="z-40 px-4 pt-4 md:sticky md:top-0 md:px-6">
        <div className="bg-background/90 mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border pr-3 pl-6 shadow-sm backdrop-blur">
          <Logo />
          <Suspense fallback={<div className="hidden h-9 md:block" />}>
            <DashboardNav className="hidden md:flex" />
          </Suspense>
          <Suspense fallback={<div className="bg-muted size-10 rounded-full" />}>
            <UserMenu />
          </Suspense>
        </div>
        <Suspense fallback={<div className="mt-4 h-9 md:hidden" />}>
          <DashboardNav className="mt-4 justify-center md:hidden" />
        </Suspense>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
