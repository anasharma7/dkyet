import type { CanvasData } from "@/types/canvas";

export function StatsFooter({ stats }: { stats: CanvasData["stats"] }) {
  const cells = [
    { label: "items", value: stats.items },
    { label: "signals", value: stats.signals },
    { label: "views", value: stats.views },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {cells.map((c) => (
        <div
          key={c.label}
          className="border border-[var(--border)] bg-[var(--surface)] px-2 py-2 text-center"
        >
          <div className="font-mono text-lg font-medium tabular-nums">{c.value}</div>
          <div className="font-mono text-[9px] uppercase text-[var(--muted)]">{c.label}</div>
        </div>
      ))}
    </div>
  );
}
