import { Suspense } from "react";
import Link from "next/link";
import { AuthDivider, AuthShell } from "@/components/auth-shell";
import { GoogleButton } from "@/components/google-button";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to manage your bookings."
      footer={
        <>
          New here?{" "}
          <Link
            href="/signup"
            className="text-primary font-semibold underline-offset-4 hover:underline"
          >
            Create account
          </Link>
        </>
      }
    >
      <GoogleButton label="Continue with Google" />
      <AuthDivider />
      <Suspense fallback={<div className="h-56" />}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
