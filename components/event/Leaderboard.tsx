import { Hourglass } from "lucide-react";
import { SHORTLISTED_TEAMS } from "@/data/event";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

export default function Leaderboard() {
  return (
    <section id="leaderboard" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Leaderboard"
          title="Shortlisted for the finals"
          description="Teams moving from the online preliminary round to the offline finals at VIT Chennai."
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
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04] text-xs tracking-wider text-slate-400 uppercase">
                    <th scope="col" className="w-16 px-5 py-4">#</th>
                    <th scope="col" className="px-5 py-4">Team</th>
                    <th scope="col" className="px-5 py-4">College</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {SHORTLISTED_TEAMS.map((t, i) => (
                    <tr key={`${t.teamName}-${i}`} className="transition-colors hover:bg-white/[0.03]">
                      <td className="px-5 py-4 font-mono text-slate-500">{String(i + 1).padStart(2, "0")}</td>
                      <td className="px-5 py-4 font-medium text-white">{t.teamName}</td>
                      <td className="px-5 py-4 text-slate-400">{t.collegeName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
