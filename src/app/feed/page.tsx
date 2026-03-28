"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Loader2 } from "lucide-react";

type Photo = { id: number; title: string; url: string };

export default function FeedPage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/post");
        const data = await res.json();
        const sorted = [...data].sort(
          (a: { timestamp: string }, b: { timestamp: string }) =>
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
        setPhotos(
          sorted.map(
            (post: {
              id: number;
              animalName: string;
              picture: string;
            }) => ({
              id: post.id,
              title: post.animalName,
              url: post.picture,
            })
          )
        );
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-accent" />
      </div>
    );
  }

  if (photos.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-black/15 bg-card/50 px-6 py-16 text-center">
        <p className="font-display text-xl font-semibold">No posts yet</p>
        <p className="mt-2 text-sm text-muted">
          Be the first to share a wildlife photo from the trail.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Feed</h1>
        <p className="mt-1 text-sm text-muted">
          Latest sightings from the community.
        </p>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <li key={photo.id}>
            <Link
              href={`/feed/${photo.id}`}
              className="group block overflow-hidden rounded-3xl border border-black/5 bg-card shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-black/5">
                <Image
                  src={photo.url}
                  alt={photo.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition group-hover:opacity-100" />
              </div>
              <div className="p-4">
                <p className="font-medium text-foreground">{photo.title}</p>
                <p className="text-xs text-muted">Open post →</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
