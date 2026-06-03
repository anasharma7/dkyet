export const CATEGORIES = [
  "AI",
  "DATA",
  "SECURITY",
  "SOCIETY",
  "CYBER",
  "OPINION",
  "NEWS",
  "ESSAY",
  "REPORT",
  "AUDIO",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Pulse = "hot" | "cool" | "neutral";

export type CanvasItemType = "headline" | "link" | "snippet" | "audio" | "note";

interface BaseItem {
  id: string;
  type: CanvasItemType;
  tags: Category[];
  createdAt: string;
}

export interface HeadlineItem extends BaseItem {
  type: "headline";
  title: string;
  url: string;
  source: string;
  category: Category;
  pulse: Pulse;
}

export interface LinkItem extends BaseItem {
  type: "link";
  title: string;
  url: string;
  source?: string;
  take?: string;
}

export interface SnippetItem extends BaseItem {
  type: "snippet";
  quote: string;
  attribution: string;
  url?: string;
  take?: string;
}

export interface AudioItem extends BaseItem {
  type: "audio";
  title: string;
  src: string;
  duration?: string;
  take?: string;
}

export interface NoteItem extends BaseItem {
  type: "note";
  body: string;
}

export type CanvasItem =
  | HeadlineItem
  | LinkItem
  | SnippetItem
  | AudioItem
  | NoteItem;

export interface SignalSpike {
  id: string;
  prompt: string;
  source?: string;
  options: { id: string; label: string; tone: "progress" | "danger" | "caution" | "neutral" }[];
}

export type Interaction =
  | {
      id: string;
      at: string;
      kind: "vote";
      spikeId: string;
      optionId: string;
      label: string;
    }
  | { id: string; at: string; kind: "signal"; amount: number }
  | { id: string; at: string; kind: "add"; itemType: CanvasItemType; itemId: string; title: string }
  | { id: string; at: string; kind: "view" };

export interface CanvasData {
  version: number;
  signalSpike: SignalSpike;
  items: CanvasItem[];
  stats: { items: number; signals: number; views: number };
  xp: { level: number; label: string; current: number; max: number };
  /** Latest pulse vote per spike id */
  pulseVotes: Record<string, string>;
  clicker: { streak: number };
  interactions: Interaction[];
}

export type AddCanvasPayload =
  | Omit<LinkItem, "id" | "createdAt">
  | Omit<SnippetItem, "id" | "createdAt">
  | Omit<AudioItem, "id" | "createdAt">
  | Omit<NoteItem, "id" | "createdAt">
  | Omit<HeadlineItem, "id" | "createdAt">;

export interface AddItemOptions {
  alsoHeadline?: boolean;
}
