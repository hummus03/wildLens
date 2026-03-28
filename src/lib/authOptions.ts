import bcrypt from "bcryptjs";
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "./db";
import { NextAuthOptions } from "next-auth";
import type { JWT } from "next-auth/jwt";

const authOptions: NextAuthOptions = {
  debug: process.env.NODE_ENV === "development",
  providers: [
    CredentialsProvider({
      id: "normal",
      name: "Username / Password",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const username = credentials?.username as string | undefined;
        const password = credentials?.password as string | undefined;
        if (!username || !password) return null;
        try {
          const user = await prisma.user.findFirst({
            where: { username: { equals: username } },
          });
          if (user != null) {
            const samePassword = await bcrypt.compare(password, user.password);
            if (samePassword) {
              const { id, username: u, profilePicture, liked_comments, role } =
                user;
              const likedParsed = JSON.parse(
                liked_comments || "[]"
              ) as number[];
              return {
                id,
                username: u,
                profilePicture,
                liked_comments: likedParsed,
                role,
              };
            }
          }
        } catch (error) {
          console.log("error", JSON.stringify(error));
        }
        return null;
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (token) {
        const id = (token as JWT & { userId?: number }).userId as number;
        const user = await prisma.user.findFirst({
          where: { id: { equals: id } },
        });
        if (user !== null) {
          const { password, liked_comments, ...rest } = user;
          void password;
          Object.assign(session.user, {
            ...rest,
            liked_comments: JSON.parse(liked_comments || "[]") as number[],
          });
        }
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
      }
      return token;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export { authOptions };
