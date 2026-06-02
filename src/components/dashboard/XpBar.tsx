import type { CanvasData } from "@/types/canvas";

export function XpBar({ xp }: { xp: CanvasData["xp"] }) {
  const pct = Math.round((xp.current / xp.max) * 100);
  return (
    <div className="border-b border-[var(--border)] px-4 py-2 md:px-6">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
        <span>
          LVL {xp.level} — {xp.label}
        </span>
        <span>
          {xp.current} / {xp.max} XP
        </span>
      </div>
      <div className="mt-1.5 h-2 border border-[var(--border)] bg-[var(--surface)]">
        <div
          className="h-full bg-emerald-600/80 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
