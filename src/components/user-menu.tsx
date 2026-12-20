import { auth, signOut } from "@/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export async function UserMenu() {
  const session = await auth();
  const user = session?.user;

  return (
    <div className="flex items-center gap-3">
      <span className="hidden text-[15px] font-medium sm:block">{user?.name ?? "Account"}</span>
      <Avatar className="size-10">
        <AvatarImage src={user?.image ?? undefined} alt={user?.name ?? "You"} />
        <AvatarFallback>{user?.name?.[0]?.toUpperCase() ?? "U"}</AvatarFallback>
      </Avatar>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
      >
        <Button type="submit" variant="outline">
          Log out
        </Button>
      </form>
    </div>
  );
}
