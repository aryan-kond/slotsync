import { Card } from "@/components/ui/card";
import { Logo } from "@/components/logo";

export function AuthShell({
  title,
  subtitle,
  footer,
  children,
}: {
  title: string;
  subtitle: string;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <Logo className="mb-8 h-10" />

      <Card className="w-full max-w-md gap-6 rounded-3xl p-8 shadow-sm md:p-10">
        <div className="text-center">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="text-muted-foreground mt-1.5">{subtitle}</p>
        </div>

        {children}
      </Card>

      <p className="text-muted-foreground mt-6 rounded-full bg-white px-5 py-2 shadow-sm">
        {footer}
      </p>
    </div>
  );
}

export function AuthDivider() {
  return (
    <div className="text-muted-foreground flex items-center gap-4 text-base">
      <span className="bg-border h-px flex-1" />
      or
      <span className="bg-border h-px flex-1" />
    </div>
  );
}
