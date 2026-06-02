import { categoryStyles } from "@/lib/canvas";
import type { Category } from "@/types/canvas";

export function CategoryBadge({ category }: { category: Category }) {
  const s = categoryStyles(category);
  return (
    <span
      className={`inline-block border px-1.5 py-0 text-[10px] font-mono uppercase tracking-wide ${s.bg} ${s.text} ${s.border}`}
    >
      {category}
    </span>
  );
}
