// Publish an article draft from seo-project/drafts/<file>.md to Sanity.
// Usage: node --env-file=.env.local scripts/publish-draft-post.mjs seo-project/drafts/<file>.md [--dry]
// Needs SANITY_API_WRITE_TOKEN (Editor) in .env.local. Creates category "SEO" if missing.
// Draft format: "## Sanity fields" list (- **Field:** value), then "## Body" in markdown,
// with "### FAQ" (bold questions) and "### Next step" (CTA) handled as blocks.
import { readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { createClient } from "@sanity/client";

const [file, flag] = process.argv.slice(2);
const dry = flag === "--dry";
const md = readFileSync(file, "utf8").replace(/\r/g, "");
const key = () => randomBytes(6).toString("hex");

const fieldsPart = md.split("## Sanity fields")[1].split("\n---")[0];
const field = (name) => (fieldsPart.match(new RegExp(`- \\*\\*${name}[^*]*:\\*\\* (.+)`)) || [])[1]?.trim();
const takeaways = (fieldsPart.split("**Key takeaways:**")[1] || "").split("\n").filter((l) => /^\s+- /.test(l)).map((l) => l.replace(/^\s+- /, "").trim());
const body = md.split("## Body")[1].split("\n## Sources")[0].replace(/\n---\s*$/, "");

/** Inline markdown (**bold**, *em*, [text](href)) to Portable Text spans. */
function spans(text) {
  const children = [], markDefs = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0, m;
  const push = (t, marks = []) => t && children.push({ _type: "span", _key: key(), text: t, marks });
  while ((m = re.exec(text))) {
    push(text.slice(last, m.index));
    if (m[1]) push(m[1], ["strong"]);
    else if (m[2]) push(m[2], ["em"]);
    else { const k = key(); markDefs.push({ _type: "link", _key: k, href: m[4], blank: false }); push(m[3], [k]); }
    last = re.lastIndex;
  }
  push(text.slice(last));
  return { children, markDefs };
}
const block = (text, style = "normal", list) => ({ _type: "block", _key: key(), style, ...spans(text), ...(list ? { listItem: list, level: 1 } : {}) });

const out = [];
for (const section of body.split(/\n(?=### )/)) {
  const lines = section.trim().split("\n");
  let heading = null;
  if (lines[0].startsWith("### ")) heading = lines.shift().slice(4).trim();
  if (heading === "FAQ") {
    const items = [];
    for (let i = 0; i < lines.length; i++) {
      const q = lines[i].match(/^\*\*(.+)\*\*$/);
      if (q) items.push({ _type: "qa", _key: key(), question: q[1], answer: lines[i + 1].trim() });
    }
    out.push({ _type: "faqBlock", _key: key(), title: "Frequently asked questions", items });
    continue;
  }
  if (heading === "Next step") {
    out.push({ _type: "ctaBlock", _key: key(), title: "Not sure what your business needs?", text: "Get a free SEO audit: we will show you what is holding your site back and what it would cost to fix.", buttonLabel: "Get a free SEO audit", buttonHref: "/contact" });
    continue;
  }
  if (heading) out.push(block(heading, "h2"));
  let table = null;
  for (const raw of lines.join("\n").split(/\n\n+/)) {
    const para = raw.trim();
    if (!para) continue;
    if (para.startsWith("|")) {
      const rows = para.split("\n").filter((l) => !/^\|[-| ]+\|$/.test(l)).map((l) => ({ _type: "row", _key: key(), cells: l.split("|").slice(1, -1).map((c) => c.trim()) }));
      table = { _type: "table", _key: key(), headerRow: true, rows };
      out.push(table);
    } else if (para.startsWith("- ")) {
      for (const li of para.split("\n")) out.push(block(li.replace(/^- /, ""), "normal", "bullet"));
    } else out.push(block(para.replace(/\n/g, " ")));
  }
}

const slug = field("Slug");
const doc = {
  _id: `post-${slug}`,
  _type: "post",
  title: field("Title"),
  slug: { _type: "slug", current: slug },
  excerpt: field("Excerpt \\(≤220\\)") || field("Excerpt"),
  keyTakeaways: takeaways,
  body: out,
  category: { _type: "reference", _ref: "category-seo" },
  relatedService: { _type: "reference", _ref: "service-seo" },
  author: { _type: "reference", _ref: "author-smart-solutions-team" },
  publishedAt: new Date().toISOString(),
  seo: { _type: "seo", metaTitle: field("Meta title \\(\\d+\\)"), metaDescription: field("Meta description \\(\\d+\\)"), noindex: false },
};

if (dry || process.argv.includes("--dry")) {
  console.log(JSON.stringify({ ...doc, body: `${out.length} blocks: ${out.map((b) => b.style || b._type).join(",")}` }, null, 2));
  process.exit(0);
}
const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) { console.error("Missing SANITY_API_WRITE_TOKEN in .env.local"); process.exit(1); }
const client = createClient({ projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production", token, apiVersion: "2025-01-01", useCdn: false });
await client.createIfNotExists({ _id: "category-seo", _type: "category", title: "SEO", slug: { _type: "slug", current: "seo" }, description: "Search engine optimisation for small and medium businesses in the GTA: costs, local SEO, AI search and how to get found on Google." });
const res = await client.createOrReplace(doc);
console.log(`Published ${res._id} → /insights/${slug}`);
