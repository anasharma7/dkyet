"use client";

import { useCallback, useEffect, useState } from "react";
import { getSeedCanvas, newId } from "@/lib/canvas";
import { itemDisplayTitle, linkToHeadline } from "@/lib/generate";
import type {
  AddCanvasPayload,
  AddItemOptions,
  CanvasData,
  CanvasItem,
  Interaction,
} from "@/types/canvas";

const STORAGE_KEY = "coredump-canvas-v1";
const VIEW_SESSION_KEY = "coredump-viewed-session";

function normalize(data: CanvasData): CanvasData {
  return {
    ...data,
    pulseVotes: data.pulseVotes ?? {},
    clicker: data.clicker ?? { streak: 0 },
    interactions: data.interactions ?? [],
  };
}

function loadCanvas(): CanvasData {
  if (typeof window === "undefined") return normalize(getSeedCanvas());
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return normalize(JSON.parse(raw) as CanvasData);
  } catch {
    /* use seed */
  }
  return normalize(getSeedCanvas());
}

function persist(data: CanvasData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

type InteractionInput =
  | { kind: "vote"; spikeId: string; optionId: string; label: string }
  | { kind: "signal"; amount: number }
  | { kind: "add"; itemType: CanvasItem["type"]; itemId: string; title: string }
  | { kind: "view" };

function pushInteraction(
  interactions: Interaction[],
  interaction: InteractionInput,
): Interaction[] {
  const entry: Interaction = {
    ...interaction,
    id: newId(),
    at: new Date().toISOString(),
  } as Interaction;
  return [entry, ...interactions].slice(0, 100);
}

export function useCanvas(initial: CanvasData) {
  const [data, setData] = useState<CanvasData>(() => normalize(initial));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setData(loadCanvas());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) persist(data);
  }, [data, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (sessionStorage.getItem(VIEW_SESSION_KEY)) return;
    sessionStorage.setItem(VIEW_SESSION_KEY, "1");
    setData((prev) => ({
      ...prev,
      stats: { ...prev.stats, views: prev.stats.views + 1 },
      interactions: pushInteraction(prev.interactions, { kind: "view" }),
    }));
  }, [hydrated]);

  const addItem = useCallback((payload: AddCanvasPayload, options?: AddItemOptions) => {
    const id = newId();
    const createdAt = new Date().toISOString();
    const item = { ...payload, id, createdAt } as CanvasItem;
    const items: CanvasItem[] = [item];

    if (options?.alsoHeadline && payload.type === "link") {
      items.push({ ...linkToHeadline(item as Extract<CanvasItem, { type: "link" }>), id: newId() });
    }

    setData((prev) => ({
      ...prev,
      items: [...items, ...prev.items],
      stats: { ...prev.stats, items: prev.stats.items + items.length },
      interactions: pushInteraction(prev.interactions, {
        kind: "add",
        itemType: payload.type,
        itemId: id,
        title: itemDisplayTitle(item),
      }),
    }));
    return item;
  }, []);

  const recordSignal = useCallback((amount = 1) => {
    setData((prev) => ({
      ...prev,
      stats: { ...prev.stats, signals: prev.stats.signals + amount },
      clicker: { streak: prev.clicker.streak + 1 },
      xp: {
        ...prev.xp,
        current: Math.min(prev.xp.current + amount, prev.xp.max),
      },
      interactions: pushInteraction(prev.interactions, { kind: "signal", amount }),
    }));
  }, []);

  const recordVote = useCallback((spikeId: string, optionId: string, label: string) => {
    setData((prev) => {
      if (prev.pulseVotes[spikeId]) return prev;
      return {
        ...prev,
        pulseVotes: { ...prev.pulseVotes, [spikeId]: optionId },
        stats: { ...prev.stats, signals: prev.stats.signals + 3 },
        xp: {
          ...prev.xp,
          current: Math.min(prev.xp.current + 3, prev.xp.max),
        },
        interactions: pushInteraction(prev.interactions, {
          kind: "vote",
          spikeId,
          optionId,
          label,
        }),
      };
    });
  }, []);

  const resetToSeed = useCallback(() => {
    const seed = normalize(getSeedCanvas());
    setData(seed);
    persist(seed);
    sessionStorage.removeItem(VIEW_SESSION_KEY);
  }, []);

  const exportJson = useCallback(() => {
    return JSON.stringify(data, null, 2);
  }, [data]);

  return {
    data,
    hydrated,
    addItem,
    recordSignal,
    recordVote,
    resetToSeed,
    exportJson,
  };
}
