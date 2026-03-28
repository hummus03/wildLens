"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
export default function SignupPage() {
  const [error, setError] = useState(false);
  const router = useRouter();

  async function handleSignup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const password = data.get("password")?.toString() ?? "";
    const confirm = data.get("passwordConfirmation")?.toString() ?? "";
    if (password !== confirm) {
      setError(true);
      return;
    }
    const signUpData = {
      username: data.get("username")?.toString() ?? "",
      password,
    };
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(signUpData),
    });
    if (res.ok) {
      const result = await signIn("normal", { ...signUpData, redirect: false });
      if (result && !result.error) {
        setError(false);
        router.push("/map");
        return;
      }
    }
    setError(true);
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
          <p className="font-display text-3xl font-semibold">Join WildLens</p>
          <p className="mt-2 text-sm text-muted">
            Create a username and password to get started.
          </p>
        </div>
        <form className="flex flex-col gap-5" onSubmit={handleSignup}>
          {error && (
            <p className="rounded-xl bg-danger/10 px-3 py-2 text-center text-sm text-danger">
              We couldn’t sign you up. Try a different username or matching passwords.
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
              className="w-full rounded-xl border border-black/10 bg-background px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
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
              className="w-full rounded-xl border border-black/10 bg-background px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label
              htmlFor="passwordConfirmation"
              className="mb-1 block text-sm text-muted"
            >
              Confirm password
            </label>
            <input
              id="passwordConfirmation"
              name="passwordConfirmation"
              type="password"
              required
              className="w-full rounded-xl border border-black/10 bg-background px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <button
            type="submit"
            className="mt-2 rounded-xl bg-accent py-3 text-sm font-semibold text-white shadow-soft hover:bg-accent-hover"
          >
            Sign up
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-accent hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
