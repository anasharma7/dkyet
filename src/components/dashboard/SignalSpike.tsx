"use client";

import type { SignalSpike as SignalSpikeData } from "@/types/canvas";

const toneBorder: Record<string, string> = {
  progress: "border-emerald-500 hover:bg-emerald-50",
  danger: "border-red-500 hover:bg-red-50",
  caution: "border-amber-500 hover:bg-amber-50",
  neutral: "border-sky-500 hover:bg-sky-50",
};

export function SignalSpike({
  spike,
  onVote,
}: {
  spike: SignalSpikeData;
  onVote: (optionId: string) => void;
}) {
  return (
    <section className="border border-[var(--border)] bg-[var(--surface)] p-4">
      <p className="font-mono text-[10px] uppercase tracking-wider text-red-700">
        signal spike — daily opinion pulse
      </p>
      <p className="mt-3 text-sm leading-relaxed md:text-[15px]">{spike.prompt}</p>
      {spike.source && (
        <p className="mt-2 font-mono text-[10px] text-[var(--muted)]">via {spike.source}</p>
      )}
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {spike.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onVote(opt.id)}
            className={`border-2 px-3 py-2.5 text-left text-xs font-mono transition-colors md:text-sm ${toneBorder[opt.tone]}`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </section>
  );
}
