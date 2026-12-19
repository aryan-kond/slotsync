import { auth, signOut } from "@/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { connection } from "next/server";

export async function UserMenu() {
  await connection();

  const session = await auth();
  const user = session?.user;

  return (
    <div className="flex items-center gap-3">
      <Avatar className="size-12">
        <AvatarImage src={user?.image ?? undefined} alt={user?.name ?? "You"} />
        <AvatarFallback>{user?.name?.[0]?.toUpperCase() ?? "U"}</AvatarFallback>
      </Avatar>

      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
      >
        <Button type="submit" variant="outline" size="sm">
          Log out
        </Button>
      </form>
    </div>
  );
}
