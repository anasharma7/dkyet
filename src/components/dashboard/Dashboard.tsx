"use client";

import { useCallback, useMemo, useState } from "react";
import { AddToCanvas } from "@/components/dashboard/AddToCanvas";
import { Header } from "@/components/dashboard/Header";
import { HeadlinesFeed } from "@/components/dashboard/HeadlinesFeed";
import { LiveFeed, type FeedEvent } from "@/components/dashboard/LiveFeed";
import { MixedMediaSection } from "@/components/dashboard/MixedMediaSection";
import { SignalClicker } from "@/components/dashboard/SignalClicker";
import { SignalSpike } from "@/components/dashboard/SignalSpike";
import { StatsFooter } from "@/components/dashboard/StatsFooter";
import { Terminal } from "@/components/dashboard/Terminal";
import { XpBar } from "@/components/dashboard/XpBar";
import { useCanvas } from "@/hooks/useCanvas";
import { partitionItems } from "@/lib/canvas";
import type { CanvasData } from "@/types/canvas";

function timeLabel() {
  return new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

export function Dashboard({ initial }: { initial: CanvasData }) {
  const { data, addItem, recordSignal, resetToSeed } = useCanvas(initial);
  const [feed, setFeed] = useState<FeedEvent[]>([]);

  const pushFeed = useCallback((message: string) => {
    setFeed((prev) => [
      { id: `${Date.now()}`, at: timeLabel(), message },
      ...prev.slice(0, 24),
    ]);
  }, []);

  const { headlines, media } = useMemo(() => partitionItems(data.items), [data.items]);

  const stats = useMemo(
    () => ({
      ...data.stats,
      items: data.items.length,
    }),
    [data.stats, data.items.length],
  );

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Header />
      <XpBar xp={data.xp} />

      <div className="mx-auto grid max-w-7xl gap-4 p-4 md:grid-cols-[1fr_320px] md:p-6 lg:grid-cols-[1fr_360px]">
        <main className="space-y-4">
          <SignalSpike
            spike={data.signalSpike}
            onVote={(id) => {
              recordSignal(3);
              pushFeed(`pulse vote: ${id}`);
            }}
          />
          <HeadlinesFeed headlines={headlines} />
          <MixedMediaSection items={media} />
          <SignalClicker
            onPing={(n) => {
              recordSignal(n);
              pushFeed(`+${n} signals`);
            }}
          />
        </main>

        <aside className="flex flex-col gap-3">
          <AddToCanvas
            onAdd={(payload) => {
              addItem(payload);
              pushFeed(`added ${payload.type} to canvas`);
            }}
          />
          <Terminal onReset={() => {
            resetToSeed();
            pushFeed("seed restored");
          }} />
          <LiveFeed events={feed} />
          <StatsFooter stats={stats} />
        </aside>
      </div>
    </div>
  );
}
