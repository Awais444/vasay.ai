import type { Metadata } from "next";
import { getContent } from "@/cms/content";
import { pageMetadata } from "@/lib/seo";
import { abs, breadcrumbs, faqPage, seoPackagesService, webPage } from "@/lib/schema";
import { faqs, months, PACKAGES_PATH as path, PACKAGES_UPDATED } from "@/lib/seoPackages";
import PageHero from "@/components/PageHero";
import { PackageAdvice, PackageCards, PackageMath, PackageScope } from "@/components/packages/PackageSections";
import Timeline from "@/components/Timeline";
import RelatedWork from "@/components/RelatedWork";
import LatestInsights from "@/components/blog/LatestInsights";
import { Faq } from "@/components/Sections";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";

const TITLE = "Monthly SEO Packages & Pricing | Smart Solutions";
const DESCRIPTION =
  "Monthly SEO packages for small and medium businesses from $950 a month. See the exact work in each package, month to month, with prices in Canadian dollars.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path });

export default async function SeoPackagesPage() {
  const c = await getContent();
  const seo = c.services.find((s) => s.slug === "seo");
  return (
    <>
      <JsonLd
        data={[
          webPage({ path, name: TITLE, description: DESCRIPTION, dateModified: PACKAGES_UPDATED, about: { "@id": `${abs(path)}#service` } }),
          breadcrumbs(path, [
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "SEO", path: "/services/seo" },
            { name: "Monthly SEO packages", path },
          ]),
          seoPackagesService(DESCRIPTION),
          faqPage(path, faqs),
        ]}
      />
      <PageHero
        compact
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "SEO", href: "/services/seo" }, { label: "Monthly SEO packages" }]}
        h1Lead="Monthly SEO packages"
        icon="Search"
        title="Know what you pay."
        accent="Know what gets done."
        sub="From $950 a month, with the pages we write and fix listed in numbers. Month to month, so you stay because it works."
        primary={{ label: "Book a free strategy call", href: "#contact" }}
        secondary={{ label: "See the packages", href: "#packages", icon: "down" }}
      />
      <PackageCards />
      <PackageScope />
      <PackageMath />
      <Timeline steps={months} />
      <RelatedWork items={c.work.filter((w) => w.services.includes("seo") || (w.result && w.category.startsWith("SEO")))} topic="SEO" />
      <PackageAdvice />
      <LatestInsights categorySlug="seo" topic="SEO" />
      <Faq items={faqs} heading={{ eyebrow: "FAQ", title: [{ text: "SEO package " }, { text: "questions.", accent: true }] }} />
      <Contact contact={c.contact} settings={c.settings} defaultService={seo?.title} />
    </>
  );
}
