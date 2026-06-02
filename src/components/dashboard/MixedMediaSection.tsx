import { MediaBlock } from "@/components/dashboard/MediaBlock";
import type { CanvasItem } from "@/types/canvas";

export function MixedMediaSection({ items }: { items: Exclude<CanvasItem, { type: "headline" }>[] }) {
  if (items.length === 0) return null;

  return (
    <section>
      <div className="mb-2">
        <h2 className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
          mixed media — the paint
        </h2>
        <p className="text-[10px] text-[var(--muted)]">
          Snippets, audio, Substack links, and notes layered on the wire.
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <MediaBlock key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
