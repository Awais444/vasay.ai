// Server Component: service pages, "Related work" (work items tagged with this service in Sanity).
import Link from "@/components/TransitionLink";
import ButtonArrow, { arrowLink } from "@/components/ButtonArrow";
import type { WorkItem } from "@/cms/types";
import { Heading } from "./Heading";
import WorkGrid from "./WorkGrid";

export default function RelatedWork({ items, topic }: { items: WorkItem[]; topic: string }) {
  if (!items.length) return null;
  return (
    <section aria-label="Related work" className="mx-auto max-w-7xl px-5 sm:px-6 section-y tone-light">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <Heading eyebrow="Related work" title={`${topic},`} accent="in practice." />
        <Link href="/work" className={`${arrowLink} shrink-0 font-semibold text-accent hover:text-accent-bright`}>
          All work
          <ButtonArrow size={16} />
        </Link>
      </div>
      <WorkGrid items={items.slice(0, 4)} className="mt-[var(--head-gap)]" />
    </section>
  );
}
