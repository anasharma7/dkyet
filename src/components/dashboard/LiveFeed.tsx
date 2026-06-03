"use client";

import { interactionMessage } from "@/lib/generate";
import type { Interaction } from "@/types/canvas";

function formatTime(iso: string) {
  try {
    return new Date(iso).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

export function LiveFeed({ interactions }: { interactions: Interaction[] }) {
  return (
    <section className="flex min-h-[140px] flex-1 flex-col border border-[var(--border)] bg-[var(--surface)] p-3">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] text-[var(--muted)]">// live feed</p>
        <span className="flex items-center gap-1 font-mono text-[10px]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          live
        </span>
      </div>
      <ul className="mt-2 flex-1 space-y-1.5 overflow-y-auto font-mono text-[10px]">
        {interactions.length === 0 && (
          <li className="text-[var(--muted)]">votes, adds, and signals appear here…</li>
        )}
        {interactions.map((e) => (
          <li key={e.id} className="border-l border-[var(--border)] pl-2">
            <span className="text-[var(--muted)]">{formatTime(e.at)}</span>{" "}
            {interactionMessage({
              kind: e.kind,
              label: e.kind === "vote" ? e.label : undefined,
              amount: e.kind === "signal" ? e.amount : undefined,
              itemType: e.kind === "add" ? e.itemType : undefined,
              title: e.kind === "add" ? e.title : undefined,
            })}
          </li>
        ))}
      </ul>
    </section>
  );
}
