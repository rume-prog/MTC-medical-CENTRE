"use client";

import { useEffect, useState } from "react";
import { openStatus } from "@/lib/hours";

/** Live "Open now / Closed, opens at…" badge. Computed after mount so
    server and client always agree (avoids hydration mismatch). */
export function StatusBadge({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<{ open: boolean; label: string } | null>(null);

  // Compute status after mount (server + first client render show the
  // neutral placeholder, then the real Nairobi status is set — avoids
  // hydration mismatch), then refresh every minute.
  useEffect(() => {
    const t = setTimeout(() => setStatus(openStatus()), 0);
    const id = setInterval(() => setStatus(openStatus()), 60_000);
    return () => {
      clearTimeout(t);
      clearInterval(id);
    };
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold ${
        status?.open
          ? "border-emerald-700/30 bg-emerald-50 text-emerald-900"
          : "border-stone-300 bg-stone-100 text-stone-700"
      } ${className}`}
      role="status"
      aria-live="polite"
    >
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 rounded-full ${status?.open ? "bg-emerald-600" : "bg-stone-400"}`}
      />
      {status ? status.label : "Checking opening hours…"}
    </span>
  );
}
