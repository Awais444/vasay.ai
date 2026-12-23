/**
 * Monthly SEO packages: the single source for prices and scope. The page, its JSON-LD, the strip on
 * /services/seo and llms.txt all read from here, so a price is changed in one place.
 */
export const PACKAGES_PATH = "/services/monthly-seo-packages";
export const PACKAGES_UPDATED = "2026-12-23";

export type SeoPackage = {
  id: "local" | "growth" | "competitive";
  name: string;
  /** CAD per month, before HST */
  price: number;
  content: number;
  fixes: number;
  forWho: string;
  highlights: string[];
};

export const packages: SeoPackage[] = [
  {
    id: "local",
    name: "Local",
    price: 950,
    content: 1,
    fixes: 5,
    forWho: "One location, customers from nearby, and a market where few competitors invest in SEO.",
    highlights: ["1 new page or article a month", "5 page fixes a month", "Google Business Profile updates", "Monthly report in plain English"],
  },
  {
    id: "growth",
    name: "Growth",
    price: 1850,
    content: 2,
    fixes: 10,
    forWho: "Several services to rank for, or customers in more than one city.",
    highlights: ["2 new pages or articles a month", "10 page fixes a month", "Everything in Local", "Outreach for links and local mentions", "Competitor tracking"],
  },
  {
    id: "competitive",
    name: "Competitive",
    price: 3500,
    content: 4,
    fixes: 20,
    forWho: "Crowded markets such as legal, real estate or home services.",
    highlights: ["4 new pages or articles a month", "20 page fixes a month", "Everything in Growth", "A strategy call every month", "Landing page changes to win more enquiries"],
  },
];

export const cad = (n: number) => `$${n.toLocaleString("en-CA")}`;

/** true = included, false = not included, string = amount. Columns follow `packages`. */
export type Cell = boolean | string;
export const scope: { group: string; rows: { label: string; cells: [Cell, Cell, Cell] }[] }[] = [
  {
    group: "Work every month",
    rows: [
      { label: "New pages or articles", cells: ["1", "2", "4"] },
      { label: "Page fixes", cells: ["5", "10", "20"] },
      { label: "Google Business Profile updates", cells: [true, true, true] },
      { label: "Technical checks: speed, indexing, broken links", cells: [true, true, true] },
      { label: "Outreach for links and local mentions", cells: [false, true, true] },
      { label: "Landing page changes to win more enquiries", cells: [false, false, true] },
    ],
  },
  {
    group: "In the first month",
    rows: [
      { label: "Site, ranking and competitor audit", cells: [true, true, true] },
      { label: "Keyword plan for your services and cities", cells: [true, true, true] },
      { label: "Search Console and Analytics setup, in your name", cells: [true, true, true] },
      { label: "Canadian directory listings checked and corrected", cells: [true, true, true] },
    ],
  },
  {
    group: "Reporting",
    rows: [
      { label: "Monthly report: clicks, rankings, enquiries", cells: [true, true, true] },
      { label: "Competitor tracking", cells: [false, true, true] },
      { label: "Monthly strategy call", cells: [false, false, true] },
    ],
  },
];

export const units = [
  {
    term: "One new page or article",
    body: "A finished service page, location page or article. We research it, write it, add the images and links, and publish it once you approve. The length depends on what the search needs.",
  },
  {
    term: "One page fix",
    body: "One existing page improved: its title, headings, copy, internal links, structured data or images. Five fixes means five pages are better at the end of the month.",
  },
];

export const months = [
  { title: "Month 1: audit and repairs", body: "We audit the site, agree the keyword plan with you and fix whatever stops Google from reading your pages. Your first new content goes live." },
  { title: "Month 2: the pages that sell", body: "Your main service pages get rewritten around what customers search for, and your Google Business Profile is brought up to date." },
  { title: "Month 3: first readings", body: "Search Console now shows which searches you appear for. We move effort to the ones that are climbing and drop the ones that aren't." },
  { title: "Months 4 to 6: build", body: "New content and links add up. Competitive searches usually take this long to move, so this is a fair point to judge the results." },
];

export const notFor = [
  { title: "You need leads this week", body: "SEO takes months. [Google Ads](/services/paid-ads) can bring enquiries within days, so start there." },
  { title: "Almost nobody searches for what you sell", body: "If the product is new, there is no search demand to capture yet. Ads and social media create it." },
  { title: "Your website can't turn visitors into enquiries", body: "More traffic won't help a page that doesn't convert. Fix the [website](/services/website-design) first." },
];

export const questions = [
  "How many pages will you write or improve each month, in numbers?",
  "Do I own the content, the Search Console account and the Business Profile?",
  "What happens if I want to stop next month?",
  "Where do the links come from? Can I see the last ten you earned?",
  "Will the report show enquiries, or only rankings?",
];

export const faqs = [
  {
    q: "How much do monthly SEO packages cost?",
    a: `Our packages cost ${packages.map((p) => `${cad(p.price)} (${p.name})`).join(", ")} a month in Canadian dollars, plus HST. The difference is how much work gets done: 1, 2 or 4 new pages or articles a month, and 5, 10 or 20 page fixes.`,
  },
  { q: "Is there a contract?", a: "No fixed term. The packages run month to month. We suggest judging results after six months, because competitive searches rarely move sooner." },
  { q: "Can I change packages?", a: "Yes. Many markets need more work at the start and less later. Tell us before the next month begins and we adjust the plan." },
  { q: "How soon will I see results?", a: "Technical and local fixes can show movement in 4 to 8 weeks. Competitive rankings usually take 3 to 6 months. Nobody can promise a date or a position." },
  { q: "What if I have more than one location?", a: "Each package covers one location. Extra locations need their own page and Business Profile work, so we quote them separately." },
  { q: "Do the packages cover ChatGPT and Google's AI answers?", a: "The same work supports both: clear answers, correct business details and pages that search engines can read. We don't sell AI visibility as a separate add-on, and no agency controls what an AI tool says." },
  { q: "Are ads included?", a: "No. Ad budgets and ad management are separate. See [paid ads](/services/paid-ads) if you want both." },
];
