"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { Map, Compass, PlusCircle, User, LogOut, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/map", label: "Map", icon: Map },
  { href: "/feed", label: "Feed", icon: Compass },
  { href: "/post", label: "Post", icon: PlusCircle },
  { href: "/profile", label: "Profile", icon: User },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const hideChrome =
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname?.startsWith("/terms");

  if (hideChrome) {
    return <>{children}</>;
  }

  return (
    <div className="bg-grain min-h-dvh">
      <header className="sticky top-0 z-40 border-b border-black/5 bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link
            href="/map"
            className="font-display text-xl font-semibold tracking-tight text-foreground"
          >
            WildLens
          </Link>
          <div className="flex items-center gap-3 text-sm">
            {status === "authenticated" && session?.user ? (
              <>
                <span className="hidden text-muted sm:inline">
                  Hi,{" "}
                  <span className="font-medium text-foreground">
                    {session.user.username}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/map" })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3 py-1.5 text-foreground transition hover:bg-black/5"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3 py-1.5 transition hover:bg-black/5"
                >
                  <LogIn className="h-4 w-4" />
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="rounded-full bg-accent px-3 py-1.5 text-white shadow-soft transition hover:bg-accent-hover"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-28 pt-6">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-black/5 bg-card/90 backdrop-blur-lg shadow-nav">
        <div className="mx-auto flex max-w-lg items-center justify-around px-2 py-2">
          {nav.map(({ href, label, icon: Icon }) => {
            const active =
              pathname === href || (href !== "/map" && pathname?.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-xs font-medium transition",
                  active
                    ? "text-accent"
                    : "text-muted hover:text-foreground"
                )}
              >
                <Icon
                  className={cn(
                    "h-6 w-6",
                    active && "text-accent"
                  )}
                  strokeWidth={active ? 2.5 : 2}
                />
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
