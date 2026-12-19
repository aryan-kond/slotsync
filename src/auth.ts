import NextAuth, { type DefaultSession } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { authConfig } from "./auth.config";

declare module "next-auth" {
  interface Session {
    user: { id: string } & DefaultSession["user"];
  }
}

const RESERVED = ["dashboard", "login", "api", "admin", "settings", "booking"];

// Turns "john.doe@gmail.com" into "johndoe" (adds digits if taken)
async function uniqueUsername(email: string) {
  const base =
    email
      .split("@")[0]
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .slice(0, 20) || "user";
  let candidate = base;
  while (
    RESERVED.includes(candidate) ||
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
        data: { username: await uniqueUsername(user.email) },
      });
    },
  },
});
