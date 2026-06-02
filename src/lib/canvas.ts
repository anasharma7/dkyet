import type { CanvasData, CanvasItem, Category, Pulse } from "@/types/canvas";
import seed from "@/data/canvas.json";

export function getSeedCanvas(): CanvasData {
  return seed as CanvasData;
}

export function categoryStyles(category: Category): {
  bg: string;
  text: string;
  border: string;
} {
  const map: Record<Category, { bg: string; text: string; border: string }> = {
    AI: { bg: "bg-red-100", text: "text-red-900", border: "border-red-300" },
    DATA: { bg: "bg-orange-100", text: "text-orange-900", border: "border-orange-300" },
    SECURITY: { bg: "bg-rose-100", text: "text-rose-900", border: "border-rose-300" },
    SOCIETY: { bg: "bg-amber-100", text: "text-amber-900", border: "border-amber-300" },
    CYBER: { bg: "bg-violet-100", text: "text-violet-900", border: "border-violet-300" },
    OPINION: { bg: "bg-yellow-100", text: "text-yellow-900", border: "border-yellow-300" },
    NEWS: { bg: "bg-emerald-100", text: "text-emerald-900", border: "border-emerald-300" },
    ESSAY: { bg: "bg-stone-200", text: "text-stone-800", border: "border-stone-400" },
    REPORT: { bg: "bg-pink-100", text: "text-pink-900", border: "border-pink-300" },
    AUDIO: { bg: "bg-sky-100", text: "text-sky-900", border: "border-sky-300" },
  };
  return map[category];
}

export function pulseColor(pulse: Pulse): string {
  if (pulse === "hot") return "bg-red-500";
  if (pulse === "cool") return "bg-sky-500";
  return "bg-neutral-400";
}

export function partitionItems(items: CanvasItem[]) {
  const headlines = items.filter((i): i is Extract<CanvasItem, { type: "headline" }> => i.type === "headline");
  const media = items.filter((i) => i.type !== "headline");
  return { headlines, media };
}

export function newId(): string {
  return `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
