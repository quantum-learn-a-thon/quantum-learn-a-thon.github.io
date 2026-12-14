import { CalendarDays, Hourglass, MapPin, Users } from "lucide-react";
import { FINALS_INFO, SHORTLISTED_TEAMS } from "@/data/event";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

/** Two-letter monogram: initials of the words, or of the capitals in a single CamelCase word. */
function monogram(name: string) {
  const words = name.split(/[\s\-_]+/).filter(Boolean);
  const parts = words.length > 1 ? words : name.match(/[A-Z][a-z]*|[a-z]+|\d+/g) ?? [name];
  if (parts.length < 2) return name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase();
  return parts.slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

const ACCENTS = [
  { tile: "from-violet-500 to-fuchsia-500", glow: "#a78bfa" },
  { tile: "from-cyan-400 to-blue-500", glow: "#67e8f9" },
  { tile: "from-fuchsia-500 to-rose-500", glow: "#f0abfc" },
  { tile: "from-emerald-400 to-cyan-500", glow: "#6ee7b7" },
];

/** Shortlisted teams for the offline finals: not a ranking, so listed alphabetically with no numbers. */
export default function Leaderboard() {
  const teams = [...SHORTLISTED_TEAMS].sort((a, b) => a.teamName.localeCompare(b.teamName, "en", { sensitivity: "base" }));

  return (
    <section id="leaderboard" className="relative scroll-mt-20 py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-1/4 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Leaderboard"
            title={
              <>
                Meet the <span className="text-gradient">finalists.</span>
              </>
            }
            description="Shortlisted from the online preliminaries on 14 Dec 2026. Listed alphabetically, not ranked."
          />
          {teams.length > 0 && (
            <Reveal delay={200}>
              <ul className="flex flex-wrap gap-3 text-sm text-slate-300 lg:justify-end">
                <li className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
                  <Users aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                  <span><b className="font-semibold text-white">{teams.length}</b> teams</span>
                </li>
                <li className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
                  <CalendarDays aria-hidden="true" className="h-4 w-4 text-violet-300" />
                  <span>Finals · <b className="font-semibold text-white">{FINALS_INFO.date}</b></span>
                </li>
                <li className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
                  <MapPin aria-hidden="true" className="h-4 w-4 text-fuchsia-300" />
                  <span>{FINALS_INFO.venue} · <b className="font-semibold text-white">{FINALS_INFO.room}</b></span>
                </li>
              </ul>
            </Reveal>
          )}
        </div>

        {teams.length === 0 ? (
          <Reveal delay={150} className="mt-12">
            <div className="relative overflow-hidden rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
              <div aria-hidden="true" className="shimmer absolute inset-0" />
              <Hourglass className="mx-auto h-8 w-8 animate-pulse text-violet-300" />
              <p className="font-display mt-4 text-xl text-white">The shortlist drops at midnight on the 14th.</p>
              <p className="mt-2 text-sm text-slate-400">Check back here once Round 1 closes.</p>
            </div>
          </Reveal>
        ) : (
          <ul className="mt-12 flex flex-wrap gap-5">
            {teams.map((t, i) => {
              const accent = ACCENTS[i % ACCENTS.length];
              return (
                <li
                  key={t.teamName}
                  className="w-full min-w-0 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
                >
                  <Reveal delay={Math.min(i, 8) * 60} variant="scale" className="h-full">
                    <article
                      style={{ ["--accent" as string]: accent.glow }}
                      className="spotlight group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
                    >
                      <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent.tile} opacity-60`} />
                      <div className="flex items-start justify-between gap-3">
                        <span
                          aria-hidden="true"
                          className={`font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accent.tile} text-base font-bold text-white shadow-lg shadow-black/30`}
                        >
                          {monogram(t.teamName)}
                        </span>
                        <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2.5 py-1 font-mono text-[10px] tracking-widest text-emerald-200 uppercase">
                          Finalist
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-xl font-semibold break-words text-white">{t.teamName}</h3>
                      <p className="mt-1 font-mono text-xs tracking-wider text-slate-500 uppercase">
                        {t.members.length} members
                      </p>

                      <ul className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                        {t.members.map((m) => (
                          <li key={m} className="flex min-w-0 items-center gap-3 text-sm text-slate-300">
                            <span
                              aria-hidden="true"
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-[10px] font-semibold text-slate-200"
                            >
                              {initials(m)}
                            </span>
                            <span className="min-w-0 break-words">{m}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
