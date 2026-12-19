import { Suspense } from "react";
import Link from "next/link";
import { DashboardNav } from "@/components/dashboard-nav";
import { UserMenu } from "@/components/user-menu";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-muted/30 min-h-screen">
      <header className="bg-background border-b">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/dashboard" className="text-primary text-2xl font-bold">
            SlotSync
          </Link>

          <Suspense fallback={<div className="h-9" />}>
            <DashboardNav />
          </Suspense>

          <Suspense fallback={<div className="bg-muted size-10 rounded-full" />}>
            <UserMenu />
          </Suspense>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
