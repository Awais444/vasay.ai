// Server Components for /services/monthly-seo-packages (and the strip on /services/seo).
import { Check, Minus } from "lucide-react";
import ButtonArrow, { arrowLink } from "@/components/ButtonArrow";
import { Heading } from "@/components/Heading";
import RichText from "@/components/RichText";
import Link from "@/components/TransitionLink";
import { cad, notFor, packages, PACKAGES_PATH, questions, scope, units, type Cell } from "@/lib/seoPackages";
import BreakEven from "./BreakEven";

const wrap = "mx-auto max-w-7xl px-5 sm:px-6";

export function PackageCards() {
  return (
    <section id="packages" className={`${wrap} section-y tone-light`}>
      <Heading eyebrow="Packages" title="Three packages," accent="priced in public." />
      <div className="mt-[var(--head-gap)] grid gap-4 lg:grid-cols-3">
        {packages.map((p) => {
          const main = p.id === "growth";
          return (
            <article
              key={p.id}
              className={`flex flex-col rounded-[var(--radius-card)] border p-7 sm:p-8 ${main ? "border-accent bg-accent text-white" : "border-brand-silver bg-white"}`}
            >
              <h3 className="text-2xl font-semibold">{p.name}</h3>
              <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-5xl font-semibold tabular-nums tracking-[-0.04em]">{cad(p.price)}</span>
                <span className={main ? "text-white/80" : "text-ink-2"}>a month</span>
              </p>
              <p className={`mt-5 lg:min-h-[5.25rem] ${main ? "text-white/85" : "text-ink-2"}`}>{p.forWho}</p>
              <ul className={`mt-6 space-y-3 border-t pt-6 ${main ? "border-white/20" : "border-brand-silver"}`}>
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-snug">
                    <Check size={20} strokeWidth={2.2} aria-hidden="true" className={`shrink-0 ${main ? "text-white" : "text-accent"}`} />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <a
                  href="#contact"
                  className={`${arrowLink} w-full justify-center rounded-full px-6 py-4 font-semibold transition-colors ${main ? "bg-white text-accent hover:bg-brand-bg" : "bg-accent text-white hover:bg-accent-bright"}`}
                >
                  Ask about {p.name}
                  <ButtonArrow />
                </a>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-6 max-w-3xl text-ink-2">
        Prices are in Canadian dollars, plus HST. Packages run month to month and cover one location. The audit is part of the first month. Ad budgets are separate.
      </p>
    </section>
  );
}

function CellValue({ value }: { value: Cell }) {
  if (typeof value === "string") return <span className="font-semibold tabular-nums">{value}</span>;
  return (
    <>
      {value ? (
        <Check size={20} strokeWidth={2.4} aria-hidden="true" className="mx-auto text-accent" />
      ) : (
        <Minus size={18} aria-hidden="true" className="mx-auto text-ink-2" />
      )}
      <span className="sr-only">{value ? "Included" : "Not included"}</span>
    </>
  );
}

export function PackageScope() {
  return (
    <section id="scope" className="bg-white section-y tone-white">
      <div className={wrap}>
        <Heading eyebrow="Full scope" title="Exactly what you get" accent="each month." />
        {/* relative: keeps the sr-only text inside the scroll box */}
        <div className="relative mt-[var(--head-gap)] overflow-x-auto rounded-[var(--radius-card)] border border-brand-silver">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Work included in each monthly SEO package</caption>
            <thead className="bg-brand-bg">
              <tr>
                <th scope="col" className="px-3 py-4 sm:px-5"><span className="sr-only">Work</span></th>
                {packages.map((p) => (
                  <th key={p.id} scope="col" className="px-1.5 py-4 text-center font-display text-[13px] font-semibold sm:w-40 sm:px-4 sm:text-base">
                    {p.name}
                    <span className="block font-sans text-[13px] font-normal text-ink-2 sm:text-sm">{cad(p.price)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            {scope.map((g) => (
              <tbody key={g.group}>
                <tr className="border-t border-brand-silver">
                  <th scope="rowgroup" colSpan={4} className="px-3 pb-3 pt-8 font-display text-lg font-semibold sm:px-5">{g.group}</th>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.label} className="border-t border-brand-silver">
                    <th scope="row" className="px-3 py-4 text-[15px] font-normal leading-snug sm:px-5 sm:text-base">{r.label}</th>
                    {r.cells.map((v, i) => (
                      <td key={packages[i].id} className="px-1.5 py-4 text-center sm:px-4"><CellValue value={v} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
        <div className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {units.map((u) => (
            <div key={u.term}>
              <h3 className="text-2xl font-semibold">What counts as {u.term.toLowerCase()}?</h3>
              <p className="mt-3 text-lg text-ink-2">{u.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PackageMath() {
  return (
    <section aria-label="Break-even calculator" className={`${wrap} section-y tone-light`}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <Heading eyebrow="Break-even" title="Will it pay" accent="for itself?" />
          <p className="mt-6 max-w-lg text-lg text-ink-2">
            Enter what a new customer is worth to you. We show how many you would need each month to cover the fee. If the number looks out of reach, SEO may be the wrong place to spend.
          </p>
          <p className="mt-4 max-w-lg text-ink-2">This is simple division, not a forecast of what we will bring in.</p>
        </div>
        <BreakEven />
      </div>
    </section>
  );
}

export function PackageAdvice() {
  return (
    <section aria-label="Before you buy" className="bg-white section-y tone-white">
      <div className={`${wrap} grid gap-16 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <h2 className="font-display text-[clamp(28px,3.2vw,42px)] font-semibold leading-[1.05]">When not to buy an SEO package</h2>
          <dl className="mt-8 divide-y divide-brand-silver border-y border-brand-silver">
            {notFor.map((n) => (
              <div key={n.title} className="py-6">
                <dt className="text-xl font-semibold">{n.title}</dt>
                <dd className="mt-2 text-ink-2 sm:text-[17px]"><RichText text={n.body} /></dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="font-display text-[clamp(28px,3.2vw,42px)] font-semibold leading-[1.05]">Five questions to ask any SEO company</h2>
          <p className="mt-5 text-lg text-ink-2">Ask us too. A good provider answers all five without a sales call.</p>
          <ol className="mt-8 list-decimal space-y-4 pl-6 text-lg marker:font-semibold marker:text-accent">
            {questions.map((q) => (
              <li key={q} className="pl-2">{q}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Link from /services/seo to the packages page. */
export function PackagesStrip() {
  return (
    <section aria-label="Monthly SEO packages" className={`${wrap} section-y tone-light`}>
      <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-brand-silver bg-white p-7 sm:p-9 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-3xl font-semibold">Monthly SEO packages from {cad(packages[0].price)}</h2>
          <p className="mt-2 max-w-2xl text-lg text-ink-2">Three packages with the monthly work listed in numbers. Prices in Canadian dollars, plus HST.</p>
        </div>
        <Link href={PACKAGES_PATH} className={`${arrowLink} shrink-0 justify-center rounded-full bg-accent px-6 py-4 font-semibold text-white transition-colors hover:bg-accent-bright`}>
          Compare SEO packages
          <ButtonArrow />
        </Link>
      </div>
    </section>
  );
}
