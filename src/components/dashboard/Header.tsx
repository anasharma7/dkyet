"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [now, setNow] = useState<string>("");

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });
    setNow(fmt());
    const t = setInterval(() => setNow(fmt()), 30_000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="border-b border-[var(--border)] px-4 py-3 md:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-sans text-2xl font-semibold tracking-tight md:text-3xl">
            CORE<span className="text-[var(--accent)]">//</span>DUMP
          </h1>
          <p className="mt-0.5 font-mono text-xs text-[var(--muted)]">
            worldview dashboard — private canvas
          </p>
        </div>
        <div className="text-right font-mono text-xs text-[var(--muted)]">
          <div>{now || "—"}</div>
          <div className="mt-1 flex items-center justify-end gap-1.5">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span>live</span>
          </div>
        </div>
      </div>
    </header>
  );
}
