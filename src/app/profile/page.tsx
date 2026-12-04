"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Camera, Loader2, User } from "lucide-react";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [photos, setPhotos] = useState<
    { id: number; url: string; title: string }[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  const userId = session?.user?.id;

  useEffect(() => {
    if (!userId) return;
    (async () => {
      try {
        const res = await fetch(`/api/profile?userId=${userId}`);
        const data = await res.json();
        if (data.posts && Array.isArray(data.posts)) {
          setPhotos(
            data.posts.map(
              (p: { id: number; picture: string; animalName: string }) => ({
                id: p.id,
                url: p.picture,
                title: p.animalName,
              })
            )
          );
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [userId]);

  if (!session) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-accent" />
      </div>
    );
  }

  const updatePhoto = async (file: File) => {
    const fd = new FormData();
    fd.append("profile_picture", file);
    fd.append("userId", session.user.id.toString());
    const res = await fetch("/api/profile", { method: "POST", body: fd });
    if (res.ok) {
      router.refresh();
    }
  };

  return (
    <div className="space-y-8">
      <div className="overflow-hidden rounded-3xl border border-black/5 bg-card shadow-soft">
        <div className="h-40 bg-gradient-to-br from-accent/30 to-ring/20" />
        <div className="relative -mt-16 flex flex-col items-center px-4 pb-8">
          <div className="relative">
            <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-card bg-background shadow-soft">
              {session.user.profilePicture ? (
                <Image
                  src={session.user.profilePicture}
                  alt=""
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-muted">
                  <User className="h-12 w-12" />
                </div>
              )}
            </div>
            <label className="absolute bottom-0 right-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-accent text-white shadow-soft hover:bg-accent-hover">
              <Camera className="h-4 w-4" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void updatePhoto(f);
                }}
              />
            </label>
          </div>
          <h1 className="font-display mt-4 text-2xl font-semibold">
            {session.user.username}
          </h1>
          <Link href="/terms" className="mt-2 text-xs text-accent hover:underline">
            Terms of service
          </Link>
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl font-semibold">Your posts</h2>
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
          </div>
        ) : photos.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-black/15 p-10 text-center text-sm text-muted">
            No posts yet — share something from the trail.
          </p>
        ) : (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/feed/${p.id}`}
                  className="group block overflow-hidden rounded-2xl border border-black/5 bg-card shadow-soft"
                >
                  <div className="relative aspect-square">
                    <Image
                      src={p.url}
                      alt={p.title}
                      fill
                      className="object-cover transition group-hover:scale-105"
                    />
                  </div>
                  <p className="p-3 text-sm font-medium">{p.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
