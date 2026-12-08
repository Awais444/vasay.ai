import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "@/components/TransitionLink";
import ButtonArrow, { arrowLink } from "@/components/ButtonArrow";
import { getContent } from "@/cms/content";
import { pageMetadata } from "@/lib/seo";
import { abs, breadcrumbs, caseStudy, webPage } from "@/lib/schema";
import { imageUrl } from "@/sanity/client";
import PageHero from "@/components/PageHero";
import WorkGrid from "@/components/WorkGrid";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";

/** One page per work item that has a case-study slug in Sanity. */
export async function generateStaticParams() {
  const { work } = await getContent();
  const slugs = work.filter((w) => w.slug).map((w) => ({ slug: w.slug as string }));
  // Cache Components needs at least one entry; an unknown slug simply 404s.
  return slugs.length ? slugs : [{ slug: "case-study" }];
}

const description = (w: { seoDescription?: string; description: string }) => w.seoDescription || w.description;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const w = (await getContent()).work.find((x) => x.slug === slug);
  if (!w) return {};
  return pageMetadata({ title: `${w.title} | Case Study | Smart Solutions`, description: description(w), path: `/work/${slug}`, type: "article" });
}

export const instant = false;

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = await getContent();
  const w = c.work.find((x) => x.slug === slug);
  if (!w) notFound();

  const path = `/work/${slug}`;
  const services = w.services.map((s) => c.services.find((x) => x.slug === s)).filter((s) => s !== undefined);
  const cover = w.image ? imageUrl(w.image, 1600, 1200) : w.imageSrc;
  const more = c.work.filter((x) => x.slug && x.slug !== slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={[
          webPage({ path, name: w.title, description: description(w), about: services[0] ? { "@id": `${abs(`/services/${services[0].slug}`)}#service` } : undefined }),
          breadcrumbs(path, [
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: w.title, path },
          ]),
          caseStudy({ path, title: w.title, description: description(w), image: cover ?? undefined, serviceSlugs: services.map((s) => s.slug) }),
        ]}
      />
      <PageHero
        compact
        crumbs={[{ label: "Home", href: "/" }, { label: "Work", href: "/work" }, { label: w.title }]}
        eyebrow={w.category}
        title={w.title}
        sub={w.description}
        primary={{ label: "Start a project like this", href: "#contact" }}
        visual={
          cover ? (
            // Cover in the hero, so the project is visible on the first screen
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] bg-white/10 shadow-2xl ring-1 ring-white/15">
              <Image src={cover} alt={w.image?.alt ?? w.title} fill priority sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
            </div>
          ) : undefined
        }
      />

      <article className="mx-auto max-w-7xl px-5 sm:px-6 section-y tone-light">
        {cover && (
          // Phones and tablets: the hero hides its visual, so the cover shows here instead.
          <div className="relative mb-12 aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-brand-black lg:hidden">
            <Image src={cover} alt={w.image?.alt ?? w.title} fill sizes="100vw" className="object-cover" />
          </div>
        )}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-12">
            {w.challenge && (
              <section aria-labelledby="cs-challenge">
                <h2 id="cs-challenge" className="font-display text-3xl font-semibold tracking-tight">The challenge</h2>
                <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-ink-2">{w.challenge}</p>
              </section>
            )}
            {w.approach.length > 0 && (
              <section aria-labelledby="cs-approach">
                <h2 id="cs-approach" className="font-display text-3xl font-semibold tracking-tight">What we did</h2>
                <ul className="mt-5 space-y-3">
                  {w.approach.map((a) => (
                    <li key={a} className="flex gap-3 text-lg leading-relaxed text-ink-2">
                      <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand-orange" />
                      {a}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {(w.outcome || w.result) && (
              <section aria-labelledby="cs-results" className="rounded-[var(--radius-card)] bg-accent p-8 text-white sm:p-10">
                <h2 id="cs-results" className="font-display text-3xl font-semibold tracking-tight">Results</h2>
                {w.result && <p className="mt-4 font-display text-2xl font-semibold text-brand-orange">{w.result}</p>}
                {w.outcome && <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-white/85">{w.outcome}</p>}
              </section>
            )}
          </div>

          <aside className="h-fit space-y-6 rounded-[var(--radius-card)] border border-brand-silver bg-white p-7 lg:sticky lg:top-32">
            {w.client && (
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-2">Client</p>
                <p className="mt-1 text-lg font-semibold">{w.client}</p>
              </div>
            )}
            {services.length > 0 && (
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-2">Services</p>
                <ul className="mt-2 space-y-1.5">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="font-semibold text-accent hover:text-accent-bright">
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {w.tech && (
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-2">Tools and technology</p>
                <p className="mt-1 text-ink-2">{w.tech}</p>
              </div>
            )}
          </aside>
        </div>
      </article>

      {more.length > 0 && (
        <section aria-label="More work" className="mx-auto max-w-7xl px-5 pb-24 sm:px-6 tone-light">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(30px,3.6vw,48px)] font-semibold tracking-[-0.035em]">More work</h2>
            <Link href="/work" className={`${arrowLink} font-semibold text-accent hover:text-accent-bright`}>
              All work
              <ButtonArrow size={16} />
            </Link>
          </div>
          <WorkGrid items={more} className="mt-10" />
        </section>
      )}

      <Contact contact={c.contact} settings={c.settings} defaultService={services[0]?.title} />
    </>
  );
}
