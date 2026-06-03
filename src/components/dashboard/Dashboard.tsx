"use client";

import { useMemo } from "react";
import { AddToCanvas } from "@/components/dashboard/AddToCanvas";
import { Header } from "@/components/dashboard/Header";
import { HeadlinesFeed } from "@/components/dashboard/HeadlinesFeed";
import { LiveFeed } from "@/components/dashboard/LiveFeed";
import { MixedMediaSection } from "@/components/dashboard/MixedMediaSection";
import { SignalClicker } from "@/components/dashboard/SignalClicker";
import { SignalSpike } from "@/components/dashboard/SignalSpike";
import { StatsFooter } from "@/components/dashboard/StatsFooter";
import { Terminal } from "@/components/dashboard/Terminal";
import { XpBar } from "@/components/dashboard/XpBar";
import { useCanvas } from "@/hooks/useCanvas";
import { partitionItems } from "@/lib/canvas";
import type { CanvasData } from "@/types/canvas";

export function Dashboard({ initial }: { initial: CanvasData }) {
  const { data, hydrated, addItem, recordSignal, recordVote, resetToSeed, exportJson } =
    useCanvas(initial);

  const { headlines, media } = useMemo(() => partitionItems(data.items), [data.items]);

  const stats = useMemo(
    () => ({
      ...data.stats,
      items: data.items.length,
    }),
    [data.stats, data.items.length],
  );

  const statsLine = `items: ${stats.items} | signals: ${stats.signals} | views: ${stats.views}`;

  const votedOptionId = data.pulseVotes[data.signalSpike.id];

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--background)] font-mono text-xs text-[var(--muted)]">
        loading canvas…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Header />
      <XpBar xp={data.xp} />

      <div className="mx-auto grid max-w-7xl gap-4 p-4 md:grid-cols-[1fr_320px] md:p-6 lg:grid-cols-[1fr_360px]">
        <main className="space-y-4">
          <SignalSpike
            spike={data.signalSpike}
            votedOptionId={votedOptionId}
            onVote={(optionId, label) => recordVote(data.signalSpike.id, optionId, label)}
          />
          <HeadlinesFeed headlines={headlines} />
          <MixedMediaSection items={media} />
          <SignalClicker
            signals={data.stats.signals}
            streak={data.clicker.streak}
            onPing={recordSignal}
          />
        </main>

        <aside className="flex flex-col gap-3">
          <AddToCanvas onAdd={addItem} />
          <Terminal
            onReset={resetToSeed}
            onExport={exportJson}
            statsLine={statsLine}
          />
          <LiveFeed interactions={data.interactions} />
          <StatsFooter stats={stats} />
        </aside>
      </div>
    </div>
  );
}
