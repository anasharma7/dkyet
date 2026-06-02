"use client";

import { useState } from "react";

export function SignalClicker({ onPing }: { onPing: (n: number) => void }) {
  const [signals, setSignals] = useState(130);
  const [streak, setStreak] = useState(1);

  const add = (n: number) => {
    setSignals((s) => s + n);
    setStreak((s) => s + 1);
    onPing(n);
  };

  return (
    <section className="border border-[var(--border)] bg-[var(--surface)] p-4">
      <p className="font-mono text-[10px] uppercase text-[var(--muted)]">signal clicker</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-2xl tabular-nums">{signals} SIGNALS</div>
          <div className="font-mono text-[10px] text-[var(--muted)]">streak: {streak}</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-ghost" onClick={() => add(1)}>
            ping
          </button>
          <button type="button" className="btn-ghost" onClick={() => add(5)}>
            burst ×5
          </button>
          <button type="button" className="btn-ghost" onClick={() => add(20)}>
            flood ×20
          </button>
        </div>
      </div>
      <div className="mt-3 h-1.5 border border-[var(--border)] bg-[var(--background)]">
        <div
          className="h-full bg-sky-600/70"
          style={{ width: `${Math.min(100, (signals % 200) / 2)}%` }}
        />
      </div>
    </section>
  );
}
