// Server Component: grid of work items (home Work section, /work hub, "Related work" on service pages).
import type { WorkItem } from "@/cms/types";
import { imageUrl } from "@/sanity/client";
import WorkCard from "./WorkCard";

export default function WorkGrid({ items, className = "" }: { items: WorkItem[]; className?: string }) {
  return (
    <div className={`grid gap-x-8 gap-y-14 md:grid-cols-2 ${className}`}>
      {items.map((w, i) => (
        <WorkCard key={w.slug || w.title} item={w} index={i} src={(w.image ? imageUrl(w.image, 1200, 900) : w.imageSrc) ?? undefined} />
      ))}
    </div>
  );
}
