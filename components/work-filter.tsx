"use client";

import { useState, type ReactNode } from "react";
import { cn } from "./ui";

type Card = { key: string; industries: string[]; node: ReactNode };

/** Filter chips over server-rendered cards. */
export function WorkFilter({ options, cards }: { options: { slug: string; name: string }[]; cards: Card[] }) {
  const [active, setActive] = useState<string | null>(null);
  const shown = active ? cards.filter((c) => c.industries.includes(active)) : cards;
  const chip = (on: boolean) =>
    cn(
      "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
      on ? "border-brand-600 bg-brand-600 text-white" : "border-steel-200 bg-white text-steel-700 hover:border-brand-300 hover:text-brand-700",
    );
  return (
    <>
      <div role="group" aria-label="Filter by industry" className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:px-0">
        <button type="button" aria-pressed={active === null} onClick={() => setActive(null)} className={chip(active === null)}>
          All ({cards.length})
        </button>
        {options.map((o) => (
          <button key={o.slug} type="button" aria-pressed={active === o.slug} onClick={() => setActive(o.slug)} className={chip(active === o.slug)}>
            {o.name} ({cards.filter((c) => c.industries.includes(o.slug)).length})
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {shown.map((c) => (
          <div key={c.key} className="flex [&>*]:flex-1">
            {c.node}
          </div>
        ))}
      </div>
    </>
  );
}
