"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const [error, setError] = useState(false);
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") router.replace("/map");
  }, [status, router]);

  async function handleSignin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const signInData = {
      username: data.get("username")?.toString() ?? "",
      password: data.get("password")?.toString() ?? "",
    };
    const result = await signIn("normal", { ...signInData, redirect: false });
    if (result && !result.error) {
      setError(false);
      router.push("/map");
    } else {
      setError(true);
    }
  }

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(45,106,79,0.35), transparent 70%)",
        }}
      />
      <div className="relative w-full max-w-md rounded-3xl border border-black/5 bg-card p-8 shadow-soft">
        <div className="mb-8 text-center">
          <p className="font-display text-3xl font-semibold text-foreground">
            WildLens
          </p>
          <p className="mt-2 text-sm text-muted">
            Log in to share sightings and explore the map.
          </p>
        </div>
        <form className="flex flex-col gap-5" onSubmit={handleSignin}>
          {error && (
            <p className="rounded-xl bg-danger/10 px-3 py-2 text-center text-sm text-danger">
              We couldn’t sign you in. Check your username and password.
            </p>
          )}
          <div>
            <label htmlFor="username" className="mb-1 block text-sm text-muted">
              Username
            </label>
            <input
              id="username"
              name="username"
              required
              autoComplete="username"
              className="w-full rounded-xl border border-black/10 bg-background px-4 py-3 text-foreground outline-none ring-0 transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm text-muted">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-xl border border-black/10 bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <button
            type="submit"
            className="mt-2 rounded-xl bg-accent py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-accent-hover"
          >
            Continue
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-muted">
          New here?{" "}
          <Link href="/signup" className="font-medium text-accent underline-offset-4 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
