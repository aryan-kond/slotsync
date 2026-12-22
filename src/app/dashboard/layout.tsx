import { Suspense } from "react";
import { DashboardNavbar } from "@/components/dashboard-navbar";
import { UserMenu } from "@/components/user-menu";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Suspense fallback={<div className="h-20" />}>
        <DashboardNavbar cta={<UserMenu />} />
      </Suspense>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
