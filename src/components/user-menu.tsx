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
      <Button type="submit" variant="outline" className="px-4 sm:px-5" aria-label="Log out">
        <LogOut />
        <span className="hidden sm:inline">Log out</span>
      </Button>
    </form>
  );
}
