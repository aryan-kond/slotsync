import { LogOut } from "lucide-react";
import { signOut } from "@/auth";
import { Button } from "@/components/ui/button";

export function UserMenu() {
  return (
    <form
      action={async () => {
        "use server";
        await signOut({ redirectTo: "/" });
      }}
    >
      <Button
        type="submit"
        variant="outline"
        className="min-w-0 px-4 sm:min-w-36 sm:px-7"
        aria-label="Log out"
      >
        <LogOut className="text-red-600" />
        <span className="hidden sm:inline">Log out</span>
      </Button>
    </form>
  );
}
