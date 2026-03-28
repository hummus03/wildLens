"use client";

import { useEffect, useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";

export function DbGate({ children }: { children: React.ReactNode }) {
  const [ok, setOk] = useState<boolean | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/status");
        const data = await res.json();
        if (!cancelled) {
          if (res.ok) setOk(true);
          else {
            setOk(false);
            setErr(data?.error ?? "Database unavailable");
          }
        }
      } catch (e) {
        if (!cancelled) {
          setOk(false);
          setErr(e instanceof Error ? e.message : "Connection failed");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (ok === null) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-muted">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
        <p className="text-sm">Connecting to your data…</p>
      </div>
    );
  }

  if (!ok) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-danger max-w-md text-sm">{err}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-soft transition hover:bg-accent-hover"
        >
          <RefreshCw className="h-4 w-4" />
          Retry
        </button>
      </div>
    );
  }

  return <>{children}</>;
}
