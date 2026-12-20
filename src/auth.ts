import NextAuth, { type DefaultSession } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { authConfig } from "./auth.config";
import { RESERVED_USERNAMES } from "@/lib/username";

declare module "next-auth" {
  interface Session {
    user: { id: string } & DefaultSession["user"];
  }
}

// Turns "john.doe@gmail.com" into "johndoe" (adds digits if taken)
async function uniqueUsername(name: string | null | undefined, email: string) {
  const source = name?.trim() || email.split("@")[0];
  const base =
    source
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .slice(0, 20) || "user";
  let candidate = base;
  while (
    RESERVED_USERNAMES.includes(candidate) ||
    (await prisma.user.findUnique({ where: { username: candidate } }))
  ) {
    candidate = `${base}${Math.floor(100 + Math.random() * 900)}`;
  }
  return candidate;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  callbacks: {
    ...authConfig.callbacks,
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
  events: {
    async createUser({ user }) {
      if (!user.id || !user.email) return;
      await prisma.user.update({
        where: { id: user.id },
        data: { username: await uniqueUsername(user.name, user.email) },
      });
    },
  },
});
