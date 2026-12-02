"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Plus, Search, X } from "lucide-react";
import { FAQ_CATEGORIES, PUBLISHED_FAQ, type FaqCategory } from "@/data/faq";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

type Filter = FaqCategory | "all";

export default function FAQ() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(PUBLISHED_FAQ[0]?.id ?? null);

  const counts = useMemo(() => {
    const c = new Map<FaqCategory, number>();
    PUBLISHED_FAQ.forEach((f) => c.set(f.category, (c.get(f.category) ?? 0) + 1));
    return c;
  }, []);
  const categories = FAQ_CATEGORIES.filter((c) => counts.get(c.id));

  const q = query.trim().toLowerCase();
  const visible = PUBLISHED_FAQ.filter(
    (f) =>
      (filter === "all" || f.category === filter) &&
      (!q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)),
  );
  // Group by category, keeping the category order.
  const groups = categories
    .map((c) => ({ ...c, items: visible.filter((f) => f.category === c.id) }))
    .filter((g) => g.items.length > 0);

  return (
    <section id="faqs" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="container-x flex flex-col gap-12 lg:flex-row xl:gap-20">
        {/* ── left: heading, search, categories ── */}
        <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:w-[34%] lg:shrink-0 lg:self-start">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Got questions? <span className="text-gradient">We&apos;ve got answers.</span>
              </>
            }
            description="Everything students usually ask before, during and after the hackathon."
          />

          <Reveal delay={150}>
            <label className="relative block">
              <span className="sr-only">Search the FAQ</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search: fee, team size, GitHub…"
                className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.03] pr-10 pl-11 text-base text-white sm:text-sm outline-none placeholder:text-slate-500 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
          </Reveal>

          <Reveal delay={200}>
            <div role="tablist" aria-label="FAQ categories" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 lg:flex-col lg:overflow-visible">
              {[{ id: "all" as const, label: "All questions", blurb: "" }, ...categories].map((c) => {
                const active = filter === c.id;
                const n = c.id === "all" ? PUBLISHED_FAQ.length : counts.get(c.id) ?? 0;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(c.id)}
                    className={`flex shrink-0 items-center justify-between gap-4 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors lg:py-3 ${
                      active ? "border-cyan-300/40 bg-cyan-300/10 text-white" : "border-white/10 text-slate-400 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <span className="whitespace-nowrap">{c.label}</span>
                    <span className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${active ? "bg-cyan-300 text-slate-950" : "bg-white/5 text-slate-400"}`}>
                      {n}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={250} className="hidden lg:block">
            <a
              href="#contact"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 to-transparent p-5 transition-colors hover:border-violet-300/40"
            >
              <span>
                <span className="block text-sm font-semibold text-white">Still stuck?</span>
                <span className="block text-xs text-slate-400">Reach your coordinator directly.</span>
              </span>
              <ArrowRight className="h-4 w-4 text-violet-200 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </aside>

        {/* ── right: grouped questions ── */}
        <div className="flex min-w-0 flex-1 flex-col gap-10" role="tabpanel">
          {groups.length === 0 && (
            <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center">
              <p className="text-white">No questions match &ldquo;{query}&rdquo;.</p>
              <p className="mt-1 text-sm text-slate-400">
                Try another word, or{" "}
                <a href="#contact" className="text-cyan-200 underline-offset-4 hover:underline">
                  ask a coordinator
                </a>
                .
              </p>
            </div>
          )}

          {groups.map((g) => (
            <div key={g.id}>
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-semibold text-white">{g.label}</h3>
                <span className="text-xs text-slate-500">{g.blurb}</span>
              </div>
              <div className="flex flex-col gap-3">
                {g.items.map((item) => {
                  const isOpen = open === item.id || (q.length > 0 && g.items.length <= 3);
                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl border transition-colors duration-300 ${
                        isOpen ? "border-white/15 bg-white/[0.05]" : "border-white/5 bg-white/[0.02] hover:border-white/10"
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`${item.id}-panel`}
                        onClick={() => setOpen(open === item.id ? null : item.id)}
                        className="flex w-full items-center justify-between gap-6 px-5 py-4 text-left sm:px-6 sm:py-5"
                      >
                        <span className="font-medium text-white">{item.question}</span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 transition-transform duration-300 ${
                            isOpen ? "rotate-45 bg-white text-slate-950" : "text-slate-300"
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                      <div
                        id={`${item.id}-panel`}
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-5 pb-5 leading-relaxed text-slate-400 sm:px-6 sm:pb-6">{item.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
