import Link from "next/link";
import { AuthDivider, AuthShell } from "@/components/auth-shell";
import { GoogleButton } from "@/components/google-button";
import { SignupForm } from "@/components/signup-form";

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Start sharing your booking link in minutes."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-primary font-semibold underline-offset-4 hover:underline"
          >
            Log in
          </Link>
        </>
      }
    >
      <GoogleButton label="Sign up with Google" />
      <AuthDivider />
      <SignupForm />
    </AuthShell>
  );
}
