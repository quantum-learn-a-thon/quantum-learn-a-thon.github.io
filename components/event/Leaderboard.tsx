import { Hourglass, Users } from "lucide-react";
import { SHORTLISTED_TEAMS } from "@/data/event";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

/** Shortlisted teams for the offline finals. Not a ranking, so no numbers. */
export default function Leaderboard() {
  return (
    <section id="leaderboard" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Leaderboard"
          title="Shortlisted for the finals"
          description="These 12 teams move from the online preliminaries to the offline finals on 15 Dec 2026 at VIT Chennai, AB3-401."
        />

        <Reveal delay={150} className="mt-10">
          {SHORTLISTED_TEAMS.length === 0 ? (
            <div className="relative overflow-hidden rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
              <div aria-hidden="true" className="shimmer absolute inset-0" />
              <Hourglass className="mx-auto h-8 w-8 animate-pulse text-violet-300" />
              <p className="font-display mt-4 text-xl text-white">The shortlist drops at midnight on the 14th.</p>
              <p className="mt-2 text-sm text-slate-400">Check back here once Round 1 closes.</p>
            </div>
          ) : (
            <ul className="flex flex-wrap gap-4">
              {SHORTLISTED_TEAMS.map((t) => (
                <li
                  key={t.teamName}
                  className="flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-cyan-300/30 hover:bg-white/[0.05] sm:w-[calc(50%-0.5rem)] lg:w-[calc((100%-2rem)/3)] xl:w-[calc((100%-3rem)/4)]"
                >
                  <p className="font-display text-lg break-words text-white">{t.teamName}</p>
                  <div className="flex items-start gap-2 text-sm text-slate-400">
                    <Users aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/70" />
                    <span className="min-w-0 break-words">{t.members.join(", ")}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </div>
    </section>
  );
}
