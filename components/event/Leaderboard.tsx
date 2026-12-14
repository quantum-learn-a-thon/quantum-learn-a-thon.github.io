import { Hourglass } from "lucide-react";
import { FINALS_INFO, SHORTLISTED_TEAMS } from "@/data/event";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

/** Shortlisted teams for the offline finals (not a ranking: alphabetical, no numbers). */
export default function Leaderboard() {
  const teams = [...SHORTLISTED_TEAMS].sort((a, b) => a.teamName.localeCompare(b.teamName, "en", { sensitivity: "base" }));

  return (
    <section id="leaderboard" className="relative scroll-mt-20 py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-1/4 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Leaderboard"
          title={
            <>
              Meet the <span className="text-gradient">finalists.</span>
            </>
          }
          description={
            <>
              Shortlisted from the online preliminaries on 14 Dec 2026.
              <span className="mt-3 block">
                Finals · <b className="font-semibold text-white">{FINALS_INFO.date}</b>
              </span>
              <span className="block">
                {FINALS_INFO.venue} · <b className="font-semibold text-white">{FINALS_INFO.room}</b>
              </span>
            </>
          }
        />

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
          <div className="mt-12 flex flex-col gap-3">
            {/* Column labels (desktop) */}
            <div aria-hidden="true" className="hidden gap-3 px-1 font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase md:flex">
              <span className="w-[26%] shrink-0 px-5">Team</span>
              <span className="min-w-0 flex-1 px-5">Members</span>
              <span className="w-36 shrink-0 px-5 text-center">Status</span>
            </div>

            <ul className="flex flex-col gap-3">
              {teams.map((t, i) => {
                return (
                  <li key={t.teamName}>
                    <Reveal delay={Math.min(i, 8) * 50}>
                      <div
                        className="group flex flex-wrap items-stretch gap-3 transition-transform duration-300 md:flex-nowrap md:hover:translate-x-1"
                      >
                        {/* Team name */}
                        <div className="spotlight flex min-w-0 flex-1 items-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-colors group-hover:border-white/20 md:w-[26%] md:flex-none">
                          <h3 className="font-display text-lg font-semibold break-words text-white">{t.teamName}</h3>
                        </div>

                        {/* Members */}
                        <div className="flex w-full min-w-0 items-center rounded-xl border border-white/10 bg-white/[0.025] px-5 py-4 transition-colors group-hover:border-white/20 md:w-auto md:flex-1">
                          <ul className="flex flex-wrap gap-x-2 gap-y-2" aria-label={`${t.teamName} members`}>
                            {t.members.map((m) => (
                              <li key={m} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-sm break-words text-slate-200">
                                {m}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Status */}
                        <div className="hidden w-36 shrink-0 items-center justify-center rounded-xl border border-emerald-300/20 bg-emerald-300/[0.07] px-4 py-4 md:flex">
                          <span className="font-mono text-xs tracking-[0.2em] text-emerald-200 uppercase">Finalist</span>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
