"use client";

import { useCallback, useEffect, useState } from "react";
import { getSeedCanvas, newId } from "@/lib/canvas";
import type { AddCanvasPayload, CanvasData, CanvasItem } from "@/types/canvas";

const STORAGE_KEY = "coredump-canvas-v1";

function loadCanvas(): CanvasData {
  if (typeof window === "undefined") return getSeedCanvas();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as CanvasData;
  } catch {
    /* use seed */
  }
  return getSeedCanvas();
}

function persist(data: CanvasData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useCanvas(initial: CanvasData) {
  const [data, setData] = useState<CanvasData>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setData(loadCanvas());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) persist(data);
  }, [data, hydrated]);

  const addItem = useCallback((payload: AddCanvasPayload) => {
    const item = {
      ...payload,
      id: newId(),
      createdAt: new Date().toISOString(),
    } as CanvasItem;

    setData((prev) => ({
      ...prev,
      items: [item, ...prev.items],
      stats: { ...prev.stats, items: prev.stats.items + 1 },
    }));
  }, []);

  const recordSignal = useCallback((amount = 1) => {
    setData((prev) => ({
      ...prev,
      stats: { ...prev.stats, signals: prev.stats.signals + amount },
      xp: {
        ...prev.xp,
        current: Math.min(prev.xp.current + amount, prev.xp.max),
      },
    }));
  }, []);

  const resetToSeed = useCallback(() => {
    const seed = getSeedCanvas();
    setData(seed);
    persist(seed);
  }, []);

  return { data, hydrated, addItem, recordSignal, resetToSeed };
}
