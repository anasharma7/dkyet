import { CategoryBadge } from "@/components/dashboard/CategoryBadge";
import type { CanvasItem } from "@/types/canvas";

function TagRow({ tags }: { tags: CanvasItem["tags"] }) {
  return (
    <div className="mt-2 flex flex-wrap gap-1">
      {tags.map((t) => (
        <CategoryBadge key={t} category={t} />
      ))}
    </div>
  );
}

export function MediaBlock({ item }: { item: Exclude<CanvasItem, { type: "headline" }> }) {
  if (item.type === "snippet") {
    return (
      <article className="border border-[var(--border)] bg-[var(--surface)] p-4">
        <p className="font-mono text-[10px] uppercase text-[var(--muted)]">snippet</p>
        <blockquote className="mt-2 border-l-2 border-[var(--accent)] pl-3 text-sm italic leading-relaxed">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
        <p className="mt-2 text-xs text-[var(--muted)]">— {item.attribution}</p>
        {item.url && (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block font-mono text-[10px] underline"
          >
            read full piece →
          </a>
        )}
        {item.take && (
          <p className="mt-3 border-t border-dashed border-[var(--border)] pt-2 text-xs">
            <span className="font-mono text-[var(--muted)]">your take: </span>
            {item.take}
          </p>
        )}
        <TagRow tags={item.tags} />
      </article>
    );
  }

  if (item.type === "audio") {
    return (
      <article className="border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex items-start justify-between gap-2">
          <p className="font-mono text-[10px] uppercase text-[var(--muted)]">audio clip</p>
          {item.duration && (
            <span className="font-mono text-[10px] text-[var(--muted)]">{item.duration}</span>
          )}
        </div>
        <h3 className="mt-1 text-sm font-medium">{item.title}</h3>
        <audio controls preload="none" className="mt-3 w-full" src={item.src}>
          <track kind="captions" />
        </audio>
        {item.take && (
          <p className="mt-2 text-xs">
            <span className="font-mono text-[var(--muted)]">your take: </span>
            {item.take}
          </p>
        )}
        <TagRow tags={item.tags} />
      </article>
    );
  }

  if (item.type === "link") {
    return (
      <article className="border border-[var(--border)] bg-[var(--surface)] p-4">
        <p className="font-mono text-[10px] uppercase text-[var(--muted)]">link — essay / substack</p>
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 block text-sm font-medium underline-offset-2 hover:underline"
        >
          {item.title}
        </a>
        {item.source && <p className="mt-1 font-mono text-[10px] text-[var(--muted)]">{item.source}</p>}
        {item.take && (
          <p className="mt-3 text-xs">
            <span className="font-mono text-[var(--muted)]">your take: </span>
            {item.take}
          </p>
        )}
        <TagRow tags={item.tags} />
      </article>
    );
  }

  return (
    <article className="border border-[var(--border)] bg-[var(--surface)] p-4">
      <p className="font-mono text-[10px] uppercase text-[var(--muted)]">note</p>
      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{item.body}</p>
      <TagRow tags={item.tags} />
    </article>
  );
}
