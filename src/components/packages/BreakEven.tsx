"use client";

import { useId, useState } from "react";
import { cad, packages } from "@/lib/seoPackages";

const MAX = 1_000_000;

/** How many new customers a month cover each package's fee. A sum, not a forecast. */
export default function BreakEven() {
  const id = useId();
  const [raw, setRaw] = useState("500");
  const profit = Math.min(Number(raw) || 0, MAX);

  return (
    <div className="rounded-[var(--radius-card)] border border-brand-silver bg-white p-6 sm:p-8">
      <label htmlFor={id} className="block text-lg font-semibold">
        Your profit from one new customer
      </label>
      <p id={`${id}-hint`} className="mt-1 text-ink-2">
        Use what you keep after costs. If customers come back, count the whole year.
      </p>
      <div className="mt-4 flex max-w-xs items-center rounded-2xl border border-brand-silver bg-brand-bg focus-within:border-accent focus-within:ring-2 focus-within:ring-accent">
        <span aria-hidden="true" className="pl-4 text-xl font-semibold text-ink-2">$</span>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          aria-describedby={`${id}-hint`}
          value={raw}
          onChange={(e) => setRaw(e.target.value.replace(/\D/g, "").slice(0, 7))}
          className="w-full bg-transparent px-2 py-3.5 text-xl font-semibold tabular-nums outline-none"
        />
      </div>
      <dl aria-live="polite" className="mt-8 divide-y divide-brand-silver border-t border-brand-silver">
        {packages.map((p) => {
          const n = profit > 0 ? Math.ceil(p.price / profit) : null;
          return (
            <div key={p.id} className="flex items-baseline justify-between gap-4 py-4">
              <dt>
                <span className="font-semibold">{p.name}</span> <span className="text-ink-2">{cad(p.price)}</span>
              </dt>
              <dd className="text-right font-semibold tabular-nums">
                {n === null ? "Enter an amount" : `${n.toLocaleString("en-CA")} new ${n === 1 ? "customer" : "customers"} a month`}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
