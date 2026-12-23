# Project log

One line per finished step or decision, newest last.

Format: `YYYY-MM-DD | step | what was done | files written`

2026-11-24 | 0 intake | Brief drafted from the site, Sanity and the conversation; 6 must-have questions sent to the user | brief.md
2026-11-24 | 0 intake | User answers: all 8 services, more cities, service-area (hidden address), GBP/tools unknown, Claude picks competitors | brief.md
2026-11-24 | 0 intake | User: Search Console set up and submitted a few days ago | brief.md
2026-11-24 | 2 SERP (pass 1) | 12 queries via web search (US index, no map pack); directories dominate | research/serp/summary.md
2026-11-24 | 3 competitors (draft) | 8 Tier A, ~15 Tier B, directories listed separately | research/competitors/selection.md
2026-11-24 | 0 intake | GSC property is vasay.ai; vasay.ai serves GoDaddy challenge page, not the site (blocker for indexing) | brief.md
2026-11-24 | 0 intake | Hosting stays on GoDaddy; vasay.ai shows JS bot challenge to non-browser requests; GSC live test needed | brief.md
2026-11-24 | 4 competitor analysis | Inventories and ranking pages for SEP, Konstruct, Thrive, Kinex, Social Media 55 (5 sites blocked scripts); vasay.ai compared | research/competitors/comparison.md
2026-11-24 | 5 keywords | 11 service, 7 price/comparison and 7 how-to clusters; no volumes (no tool export) | research/keywords/clusters.md
2026-11-24 | 6 topical map | Source context, central entity, 11 core and 12 outer topics, 6-month publishing order at 2 pieces/month | strategy/topical-map.md
2026-11-24 | 7 architecture | Target structure, /work hub + 5 case studies, 12 articles, no city pages; address decision needed | strategy/site-architecture.md, strategy/url-map.csv
2026-11-24 | 7 architecture | Owner decision: office address public (site already consistent) | brief.md, strategy/site-architecture.md
2026-11-24 | 8 briefs | 7 pages briefed for months 1-2 (SEO, Ads, /work + 2 serik case studies, SEO cost, AI automation, GoHighLevel, missed-call); 4 owner questions open | briefs/
2026-11-24 | 9 internal links | Crawl: flat graph, article not linked from its service; link map for planned pages | strategy/internal-links.md
2026-11-24 | 10 technical audit | 18 pages crawled on vercel.app; 2 high (GoDaddy bot challenge, stale GoDaddy build), 3 medium, 3 low; PageSpeed quota used up | audit/issues.md
2026-11-24 | 11 local/off-page | GBP fields, review process, citations (Clutch, DesignRush, Semrush, GoodFirms first), local links | strategy/local.md
2026-11-24 | 12 roadmap and report | 30/60/90-day roadmap (23 actions), KPIs, baseline, client summary | strategy/roadmap.md, measurement/, report.md
2026-12-08 | audit | Site checked against toolkit E-E-A-T, Next.js, AI-assistant and conversion checklists | audit/toolkit-gap.md
2026-12-08 | audit | Owner keeps placeholder testimonials visible | audit/toolkit-gap.md
2026-12-08 | build | /work hub + case study template, Related work on service pages, 3 dev case studies in Sanity, author title fix, category description; audit corrections | audit/issues.md, strategy/internal-links.md
2026-12-17 | 13 measure | GSC read (3 months): 10 clicks, 525 impressions, avg position 53.5; 25 indexed / 25 not (12 x 404 old URLs, 12 x page with redirect, 1 crawled-not-indexed); sitemap OK (18) | -
2026-12-17 | 10 technical fix | Live site 301'd /page to /page/ (Apache DirectorySlash) against canonicals and sitemap; .htaccess: DirectorySlash Off, slash rule fixed, 11 old-site URLs 301'd, all variants in one hop (technical/04); same redirects in next.config.ts. Not deployed yet; validate 404 and redirect reasons in GSC after deploy | public/.htaccess, next.config.ts
2026-12-17 | 5 keywords | neilpatel.com Ahrefs export (1,500 rows) filtered to 347 relevant; clusters, daily-blog rules (scaled content risk, 14-post batch + week-6 gate) and 30-post calendar | research/keywords/neilpatel-gap.md, research/keywords/neilpatel-relevant.csv
2026-12-17 | 8 content | Post 1 drafted from brief (SEO cost Toronto); public ranges from Clutch and Zyppy, serik.ca proof; own prices left blank for owner; awaiting named reviewer, not published | drafts/how-much-does-seo-cost-toronto.md
2026-12-17 | 8 content | Owner: publish public ranges only, no own prices; post 1 draft updated | drafts/how-much-does-seo-cost-toronto.md
2026-12-17 | 8 content | Post 1: serik numbers verified in Sanity (work-serik-seo); /work/serik-seo has no page, link changed to /services/seo; publish script ready (dry run OK, 33 blocks); blocked on Sanity write token | scripts/publish-draft-post.mjs
2026-12-17 | 8 content | Post 1 published in Sanity (post-how-much-does-seo-cost-toronto, category SEO created); renders locally; not live until GoDaddy export is rebuilt and uploaded. No named human reviewer: owner asked Claude to publish | -
2026-12-17 | 8 content | Post 1 cover image made in ChatGPT, uploaded to Sanity with alt text; renders locally | images/seo-cost-toronto-cover.png, scripts/set-post-cover.mjs
2026-12-17 | deploy | Found GoDaddy export reads Sanity project wfxxs1zv (Vercel = xqdye482); post 1 + cover published to both. Export zip built for whoever has GoDaddy access (owner has none) | E:/websites/vasay-godaddy-upload-2026-12-17.zip
2026-12-23 | 8 content + build | New page /services/monthly-seo-packages (Local 950, Growth 1,850, Competitive 3,500 CAD; owner-approved prices and quantities; no location in H1/title at owner's request). Linked from /services/seo, sitemap, llms.txt; Service + Offer schema. Terms confirmed by owner; not deployed | briefs/services-monthly-seo-packages.md, src/lib/seoPackages.ts
2026-12-23 | deploy | Post 1 price line updated in both Sanity projects (links to packages page); new export zip replaces the 2026-12-17 one; waiting for GoDaddy upload | E:/websites/vasay-godaddy-upload-2026-12-23.zip
