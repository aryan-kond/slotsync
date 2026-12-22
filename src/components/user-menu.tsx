import { LogOut } from "lucide-react";
import { signOut } from "@/auth";

export function UserMenu() {
  return (
    <form
      action={async () => {
        "use server";
        await signOut({ redirectTo: "/" });
      }}
    >
      <button type="submit" className="logout-btn" aria-label="Log out">
        <span className="sign">
          <LogOut />
        </span>
        <span className="label">Logout</span>
      </button>
    </form>
  );
}
