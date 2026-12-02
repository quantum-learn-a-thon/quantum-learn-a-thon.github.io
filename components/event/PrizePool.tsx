import { Award, Briefcase, Trophy } from "lucide-react";
import { PRIZE_TIERS } from "@/data/event";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

const ICONS = [Briefcase, Trophy, Award];
// Display order: runner-up, winner, 2nd runner-up (podium)
const ORDER = [1, 0, 2];

export default function PrizePool() {
  return (
    <section id="prizes" className="relative scroll-mt-20 py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-1/3 -z-10 mx-auto h-80 max-w-3xl rounded-full bg-violet-600/15 blur-[120px]" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Prizes"
          align="center"
          title={
            <>
              Build something brilliant. <span className="text-gradient">Get recognised.</span>
            </>
          }
          description="Awards for the top three teams in the offline final round."
        />

        <div className="mt-16 flex flex-col gap-6 md:flex-row md:items-end">
          {ORDER.map((idx, pos) => {
            const tier = PRIZE_TIERS[idx];
            const Icon = ICONS[idx];
            const first = idx === 0;
            return (
              <Reveal key={tier.rank} delay={pos * 120} variant="scale" className={first ? "order-first md:order-none md:flex-1" : "md:flex-1"}>
                <div
                  className={`spotlight group relative overflow-hidden rounded-3xl border p-8 transition-transform duration-500 hover:-translate-y-2 ${
                    first
                      ? "border-violet-300/30 bg-gradient-to-b from-violet-500/15 to-white/[0.02] md:pb-14"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  {first && <div aria-hidden="true" className="conic-border absolute inset-0 -z-10 rounded-3xl" />}
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        first ? "bg-white text-slate-950 shadow-[0_0_30px_rgba(167,139,250,0.6)]" : "bg-white/10 text-white"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-display text-5xl font-bold text-white/10">#{idx + 1}</span>
                  </div>
                  <h3 className="mt-8 text-sm tracking-wider text-slate-400 uppercase">{tier.rank}</h3>
                  <p className={`font-display mt-2 font-semibold text-white ${first ? "text-3xl" : "text-2xl"}`}>{tier.reward}</p>
                  <p className="mt-3 text-sm text-slate-400">{tier.detail}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
