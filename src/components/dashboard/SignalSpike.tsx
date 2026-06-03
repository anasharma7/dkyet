"use client";

import type { SignalSpike as SignalSpikeData } from "@/types/canvas";

const toneBorder: Record<string, string> = {
  progress: "border-emerald-500 hover:bg-emerald-50",
  danger: "border-red-500 hover:bg-red-50",
  caution: "border-amber-500 hover:bg-amber-50",
  neutral: "border-sky-500 hover:bg-sky-50",
};

const toneSelected: Record<string, string> = {
  progress: "bg-emerald-100 border-emerald-600",
  danger: "bg-red-100 border-red-600",
  caution: "bg-amber-100 border-amber-600",
  neutral: "bg-sky-100 border-sky-600",
};

export function SignalSpike({
  spike,
  votedOptionId,
  onVote,
}: {
  spike: SignalSpikeData;
  votedOptionId?: string;
  onVote: (optionId: string, label: string) => void;
}) {
  const voted = votedOptionId != null;
  const votedLabel = spike.options.find((o) => o.id === votedOptionId)?.label;

  return (
    <section className="border border-[var(--border)] bg-[var(--surface)] p-4">
      <p className="font-mono text-[10px] uppercase tracking-wider text-red-700">
        signal spike — daily opinion pulse
      </p>
      <p className="mt-3 text-sm leading-relaxed md:text-[15px]">{spike.prompt}</p>
      {spike.source && (
        <p className="mt-2 font-mono text-[10px] text-[var(--muted)]">via {spike.source}</p>
      )}
      {voted && votedLabel && (
        <p className="mt-3 font-mono text-[10px] text-emerald-800" role="status">
          recorded: {votedLabel}
        </p>
      )}
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {spike.options.map((opt) => {
          const isSelected = votedOptionId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              disabled={voted}
              onClick={() => onVote(opt.id, opt.label)}
              className={`border-2 px-3 py-2.5 text-left text-xs font-mono transition-colors md:text-sm disabled:cursor-default disabled:opacity-70 ${
                isSelected ? toneSelected[opt.tone] : toneBorder[opt.tone]
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
