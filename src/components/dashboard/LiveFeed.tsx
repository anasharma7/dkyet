"use client";

export type FeedEvent = {
  id: string;
  at: string;
  message: string;
};

export function LiveFeed({ events }: { events: FeedEvent[] }) {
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
        {events.length === 0 && (
          <li className="text-[var(--muted)]">interactions appear here…</li>
        )}
        {events.map((e) => (
          <li key={e.id} className="border-l border-[var(--border)] pl-2">
            <span className="text-[var(--muted)]">{e.at}</span> {e.message}
          </li>
        ))}
      </ul>
    </section>
  );
}
