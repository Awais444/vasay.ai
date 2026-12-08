# vasay.ai against the agency toolkit's checklists

Date: 2026-12-08. The agency repo is still an SEO toolkit only (no web-design module yet). Checked against: `on-page/02` (E-E-A-T), `technical/07` (Next.js sites), `ai-search/02` (AI assistants), `on-page/07` (landing pages and conversion), `local/` and `technical/08`. Live checks on vasay-ai.vercel.app (vasay.ai still shows GoDaddy's bot challenge).

## Missing or wrong: high priority

| # | Gap | Toolkit rule | Evidence | Fix |
|---|---|---|---|---|
| 1 | vasay.ai not reachable by bots | technical/01, ai-search/02 ("a bot robots.txt allows can still be blocked by a firewall") | GoDaddy challenge page | Owner, on GoDaddy |
| 2 | **Placeholder testimonials shown as real** | on-page/02 `[RISK]`: invented reviews are deception | 10 testimonials, 0 approved; the "Placeholder" label was removed on 2026-11-17 | Owner decided 2026-12-08 to keep them visible; replace with real testimonials as they come in |
| 3 | **Home stats must be provable** | CLAUDE.md "no invented data"; on-page/07 `[RISK]` invented claims | "15+ years", "5K+ projects delivered", "98% client satisfaction" | Owner confirms each with a source, or change/remove |
| 4 | **Contact form email may not be delivered** | on-page/07: a broken form is the most expensive fault | No Resend DKIM record on smartsolutionsinc.ca (checked 2026-12-08) | Add Resend's DNS records on GoDaddy, then send a test enquiry |
| 5 | No reviews, no directory profiles, no Business Profile confirmed | local/01, local/04 | — | Roadmap items 5–7 |

## Missing: medium priority

| # | Gap | Toolkit rule | Fix |
|---|---|---|---|
| 6 | About page lacks checkable business facts | on-page/02: legal name, registration number, founding year, memberships/licences with links | Add "Smart Solutions Inc.", Ontario corporation number, founding year, any memberships |
| 7 | Organization schema: no `foundingDate`; `sameAs` lacks Clutch/Google profile | on-page/02, google/06 | Add when facts and profiles exist |
| 8 | No case study pages | on-page/02 (proof of experience) | `/work` pages (roadmap item 8) |
| 9 | Bing not set up | ai-search/02: Copilot uses Bing's index; Bing Places for local AI answers | Bing Webmaster Tools (import from Search Console), Bing Places, IndexNow |
| 10 | Contact form asks for 8 fields | on-page/07: ask only what is needed | Make company, budget and website optional (they are); consider shortening on mobile |
| 11 | No statement on AI use in content | on-page/02: say how AI is used if readers would expect it | Short note in About or the blog footer (optional) |

## Already in place (meets the toolkit)

- Server-rendered pages with title, description, canonical and structured data in the HTML (technical/07).
- Real 404 status for missing pages.
- `robots.txt` allows search and AI bots (Googlebot, Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Applebot, Google-Extended); blocks `/api/` and `/studio` only.
- `llms.txt` and `llms-full.txt`.
- Sitemap generated from the CMS; previews and vercel.app noindexed.
- Organization with real `sameAs` social profiles, founders, Person entries for the team.
- Contact page: phone, email, address, privacy link near the form; name/address/phone consistent site-wide.
- Answer-first content with FAQ blocks.

## Small additions to robots.txt (optional)

`Claude-User` and `Perplexity-User` are not named; they fall under `User-Agent: *` and are allowed anyway.
