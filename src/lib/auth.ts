import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import type { NextAuthOptions } from "next-auth";
import type { DefaultSession } from "next-auth";

// Extend the default session type to include the id property
declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
    };
  }
}


export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "database", // optional: or 'jwt' if you prefer stateless
  },
  pages: {
    signIn: "/auth/signin", // optional: create this page or remove this line
  },
  callbacks: {
    async redirect({ url, baseUrl }) {
      // Redirect to / after login
      return "/verification-options";
    },
    async session({ session, user }) {
      // Attach the user ID to the session object (optional)
      if (session.user) {
        session.user.id = user.id;
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
