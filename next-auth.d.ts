import { type DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: number;
      username: string;
      password?: string;
      profilePicture?: string | null;
      post_like_count: number;
      liked_posts: number[];
      liked_comments: number[];
      role: string;
    } & DefaultSession["user"];
  }

  interface User {
    id: number;
    username: string;
    profilePicture?: string | null;
    liked_comments: number[];
    role: string;
  }
}
