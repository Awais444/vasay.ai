import type { Metadata } from "next";
import { getContent } from "@/cms/content";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, webPage } from "@/lib/schema";
import PageHero from "@/components/PageHero";
import WorkGrid from "@/components/WorkGrid";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";

const TITLE = "Our Work: Case Studies & Projects | Smart Solutions";
const DESCRIPTION =
  "Websites, platforms, SEO and Google Ads results from Smart Solutions, a digital agency in Concord, Ontario serving Vaughan, Toronto and the GTA.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/work" });

export default async function WorkPage() {
  const c = await getContent();
  return (
    <>
      <JsonLd
        data={[
          webPage({ type: "CollectionPage", path: "/work", name: TITLE, description: DESCRIPTION }),
          breadcrumbs("/work", [
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
        ]}
      />
      <PageHero
        compact
        crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        eyebrow="Our work"
        title="Work that"
        accent="moved the numbers."
        sub="Platforms we built, and the search and ads results we delivered for growing businesses."
        primary={{ label: "Book a free strategy call", href: "#contact" }}
      />
      <section aria-label="Projects" className="mx-auto max-w-7xl px-5 sm:px-6 section-y tone-light">
        {c.work.length ? <WorkGrid items={c.work} /> : <p className="text-lg text-ink-2">Case studies are on their way.</p>}
      </section>
      <Contact contact={c.contact} settings={c.settings} />
    </>
  );
}
