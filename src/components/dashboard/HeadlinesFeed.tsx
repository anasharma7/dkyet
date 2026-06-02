import { CategoryBadge } from "@/components/dashboard/CategoryBadge";
import { pulseColor } from "@/lib/canvas";
import type { HeadlineItem } from "@/types/canvas";

export function HeadlinesFeed({ headlines }: { headlines: HeadlineItem[] }) {
  return (
    <section className="border border-[var(--border)] bg-[var(--surface)]">
      <div className="border-b border-[var(--border)] px-3 py-2">
        <h2 className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
          headlines — curated worldview
        </h2>
        <p className="mt-0.5 text-[10px] text-[var(--muted)]">
          Drudge-density wire. Links open in a new tab.
        </p>
      </div>
      <ul className="divide-y divide-[var(--border)]">
        {headlines.map((item) => (
          <li key={item.id} className="group px-3 py-2.5 hover:bg-[var(--hover)]">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-wrap items-baseline gap-x-2 gap-y-1"
            >
              <span
                className={`mt-1 inline-block h-2 w-2 shrink-0 rounded-full ${pulseColor(item.pulse)}`}
                title={item.pulse}
              />
              <span className="min-w-0 flex-1 text-sm font-medium leading-snug group-hover:underline md:text-[15px]">
                {item.title}
              </span>
              <CategoryBadge category={item.category} />
              <span className="w-full pl-4 font-mono text-[10px] text-[var(--muted)] sm:w-auto sm:pl-0">
                {item.source}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
