"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { Heart, Loader2 } from "lucide-react";
import type { Post } from "@/app/types";
import { formatTimestamp } from "@/app/utils";

export default function PostDetailPage() {
  const params = useParams<{ post: string }>();
  const postId = params.post;
  const [post, setPost] = useState<Post | null>(null);
  const commentRef = useRef<HTMLInputElement>(null);
  const { data: session, status } = useSession();

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/post?id=${postId}`);
        const data = await res.json();
        setPost(data[0] ?? null);
      } catch (e) {
        console.error(e);
      }
    })();
  }, [postId]);

  const postComment = async () => {
    if (session === null || !commentRef.current?.value.trim()) return;
    const res = await fetch("/api/post/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        comment: commentRef.current.value,
        postId: parseInt(String(postId), 10),
        userId: session.user.id,
      }),
    });
    if (res.ok) {
      const updated = await res.json();
      setPost(updated);
      commentRef.current.value = "";
    }
  };

  const togglePostLike = async () => {
    if (session === null) return;
    const res = await fetch("/api/post/like", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: session.user.id,
        postId: parseInt(String(postId), 10),
      }),
    });
    if (res.ok) {
      const updated = await res.json();
      setPost(updated);
    }
  };

  if (post === null) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-accent" />
      </div>
    );
  }

  const liked =
    session &&
    post.likedBy?.some((u) => u.userId === session.user.id);

  return (
    <div className="space-y-6">
      <Link
        href="/feed"
        className="inline-block text-sm font-medium text-accent hover:underline"
      >
        ← Back to feed
      </Link>
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-black/5 lg:col-span-3">
          <Image
            src={post.picture}
            alt={post.caption}
            fill
            className="object-contain"
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
        </div>
        <div className="flex flex-col gap-6 lg:col-span-2">
          <div>
            <h1 className="font-display text-2xl font-semibold leading-tight">
              {post.caption}
            </h1>
            <p className="mt-2 text-sm text-muted">
              {post.animalName} · {post.user?.username}
            </p>
            <p className="mt-1 text-xs text-muted">
              {post.timestamp &&
                new Date(post.timestamp).toLocaleString(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePostLike}
              disabled={status !== "authenticated"}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm transition hover:bg-black/5 disabled:opacity-40"
            >
              <Heart
                className={`h-5 w-5 ${liked ? "fill-red-500 text-red-500" : ""}`}
              />
              {post.likedBy?.length ?? 0}
            </button>
          </div>
          <div className="flex flex-1 flex-col rounded-2xl border border-black/5 bg-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Comments
            </p>
            <ul className="mt-3 max-h-64 space-y-3 overflow-y-auto text-sm">
              {post.comments?.length ? (
                post.comments.map((c) => (
                  <li key={c.id} className="border-b border-black/5 pb-3 last:border-0">
                    <p className="text-foreground">{c.comment}</p>
                    <p className="mt-1 text-xs text-muted">
                      {c.username} · {formatTimestamp(c.timestamp)}
                    </p>
                  </li>
                ))
              ) : (
                <li className="text-muted">
                  {status === "authenticated"
                    ? "No comments yet — say hello!"
                    : "Sign in to comment."}
                </li>
              )}
            </ul>
            {status === "authenticated" && (
              <div className="mt-4 flex gap-2">
                <input
                  ref={commentRef}
                  placeholder="Write a comment…"
                  className="flex-1 rounded-xl border border-black/10 bg-background px-3 py-2 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
                <button
                  type="button"
                  onClick={postComment}
                  className="rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
                >
                  Post
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
