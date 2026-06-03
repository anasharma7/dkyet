import type {
  AddCanvasPayload,
  CanvasItem,
  Category,
  HeadlineItem,
  LinkItem,
  Pulse,
} from "@/types/canvas";

export function inferCategoryFromTags(tags: Category[]): Category {
  const wire = ["NEWS", "OPINION", "ESSAY", "REPORT", "DATA"] as const;
  for (const c of wire) {
    if (tags.includes(c)) return c;
  }
  return tags[0] ?? "NEWS";
}

export function inferPulseFromTags(tags: Category[]): Pulse {
  if (tags.some((t) => ["SECURITY", "AI", "CYBER"].includes(t))) return "hot";
  if (tags.some((t) => ["ESSAY", "OPINION"].includes(t))) return "cool";
  return "neutral";
}

export function hostnameFromUrl(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "web";
  }
}

export function linkToHeadline(link: LinkItem): HeadlineItem {
  return {
    id: link.id,
    type: "headline",
    title: link.title,
    url: link.url,
    source: link.source ?? hostnameFromUrl(link.url),
    category: inferCategoryFromTags(link.tags),
    pulse: inferPulseFromTags(link.tags),
    tags: link.tags,
    createdAt: link.createdAt,
  };
}

export function headlineFromUrl(input: {
  url: string;
  title: string;
  source?: string;
  tags: Category[];
  id: string;
  createdAt: string;
}): HeadlineItem {
  return {
    id: input.id,
    type: "headline",
    title: input.title,
    url: input.url,
    source: input.source ?? hostnameFromUrl(input.url),
    category: inferCategoryFromTags(input.tags),
    pulse: inferPulseFromTags(input.tags),
    tags: input.tags,
    createdAt: input.createdAt,
  };
}

export function interactionMessage(interaction: {
  kind: string;
  label?: string;
  amount?: number;
  itemType?: string;
  title?: string;
}): string {
  if (interaction.kind === "vote") return `pulse: ${interaction.label}`;
  if (interaction.kind === "signal") return `+${interaction.amount} signals`;
  if (interaction.kind === "add") return `added ${interaction.itemType}: ${interaction.title}`;
  if (interaction.kind === "view") return "canvas viewed";
  return interaction.kind;
}

export function validateAddPayload(
  tab: AddCanvasPayload["type"],
  fields: Record<string, string>,
): string | null {
  if (tab === "link") {
    if (!fields.url?.trim()) return "URL is required.";
    if (!fields.title?.trim()) return "Title is required (paste URL to auto-fill).";
    try {
      new URL(fields.url.trim());
    } catch {
      return "URL must be valid (include https://).";
    }
  }
  if (tab === "audio") {
    if (!fields.audioSrc?.trim()) return "Audio URL is required.";
    if (!fields.title?.trim()) return "Title is required.";
  }
  if (tab === "snippet") {
    if (!fields.quote?.trim()) return "Quote is required.";
    if (!fields.attribution?.trim()) return "Attribution is required.";
  }
  if (tab === "note" && !fields.noteBody?.trim()) return "Note text is required.";
  if (tab === "headline") {
    if (!fields.url?.trim()) return "URL is required.";
    if (!fields.title?.trim()) return "Headline title is required.";
    try {
      new URL(fields.url.trim());
    } catch {
      return "URL must be valid.";
    }
  }
  return null;
}

export function buildAddPayload(
  tab: AddCanvasPayload["type"],
  fields: Record<string, string>,
  tags: Category[],
): AddCanvasPayload | null {
  const baseTags = tags.length ? tags : (["OPINION"] as Category[]);

  if (tab === "link") {
    return {
      type: "link",
      title: fields.title.trim(),
      url: fields.url.trim(),
      source: fields.source.trim() || undefined,
      take: fields.take.trim() || undefined,
      tags: baseTags,
    };
  }
  if (tab === "headline") {
    return {
      type: "headline",
      title: fields.title.trim(),
      url: fields.url.trim(),
      source: fields.source.trim() || hostnameFromUrl(fields.url),
      category: inferCategoryFromTags(baseTags),
      pulse: inferPulseFromTags(baseTags),
      tags: baseTags,
    };
  }
  if (tab === "audio") {
    return {
      type: "audio",
      title: fields.title.trim(),
      src: fields.audioSrc.trim(),
      take: fields.take.trim() || undefined,
      tags: [...baseTags, "AUDIO"].filter((t, i, a) => a.indexOf(t) === i) as Category[],
    };
  }
  if (tab === "snippet") {
    return {
      type: "snippet",
      quote: fields.quote.trim(),
      attribution: fields.attribution.trim(),
      url: fields.url.trim() || undefined,
      take: fields.take.trim() || undefined,
      tags: baseTags,
    };
  }
  if (tab === "note") {
    return { type: "note", body: fields.noteBody.trim(), tags: baseTags };
  }
  return null;
}

export function itemDisplayTitle(item: CanvasItem): string {
  if (item.type === "note") return item.body.slice(0, 48) + (item.body.length > 48 ? "…" : "");
  if (item.type === "snippet") return item.quote.slice(0, 48) + "…";
  return item.title;
}
