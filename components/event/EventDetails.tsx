import { CalendarDays, Layers, MapPin, Trophy, Users } from "lucide-react";
import { EVENT_INFO } from "@/data/event";
import { TRACKS } from "@/data/tracks";
import Reveal from "@/components/motion/Reveal";
import Counter from "@/components/motion/Counter";
import SectionHeading from "@/components/common/SectionHeading";

// Single source for the event's key facts (the hero no longer repeats them).
const STATS = [
  { value: "14–15 Dec", label: "2026 · event dates", icon: CalendarDays, count: false },
  { value: "VIT Chennai", label: "Offline finals venue", icon: MapPin, count: false },
  { value: String(TRACKS.length), label: "Problem tracks", icon: Layers, count: true },
  { value: "2", label: "Rounds: online + offline", icon: Trophy, count: true },
  { value: "3–4", label: "Members per team", icon: Users, count: true },
];

const STAGES = [
  {
    tag: "Round 1 · 14th",
    title: "Online preliminaries",
    body: "Every registered team builds from wherever they are. Submissions close at 4:00 PM and the shortlist goes live at midnight.",
  },
  {
    tag: "Round 2 · 15th",
    title: "Offline finals at VIT Chennai",
    body: "The 12 shortlisted teams come on campus to refine, demo and defend their build in front of the judges. Winners are announced the same afternoon.",
  },
];

export default function EventDetails() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="container-x">
        {/* stats strip */}
        <div className="flex flex-wrap gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 ">
          {STATS.map(({ value, label, icon: Icon, count }, i) => {
            const cls = "font-display mt-4 block text-3xl font-semibold whitespace-nowrap text-white xl:text-4xl";
            return (
              <Reveal
                key={label}
                delay={i * 80}
                className="grow basis-[calc(50%-1px)] bg-[#070914] p-6 sm:basis-[calc(33.333%-1px)] sm:p-7 lg:basis-0 xl:p-8"
              >
                <Icon className="h-5 w-5 text-cyan-300" />
                {count ? <Counter value={value} className={cls} /> : <span className={cls}>{value}</span>}
                <p className="mt-1 text-sm text-slate-400">{label}</p>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-24 flex flex-col gap-14 lg:flex-row">
          <div className="min-w-0 lg:flex-1">
            <SectionHeading
              eyebrow="About the event"
              title={
                <>
                  Learn quantum by <span className="text-gradient">building it.</span>
                </>
              }
              description={EVENT_INFO.officialDescription}
            />

            <Reveal delay={200} className="mt-10">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">Why we&apos;re doing this</h3>
              <ul className="mt-4 space-y-4">
                {EVENT_INFO.objectives.map((o, i) => (
                  <li key={o} className="flex gap-4 text-slate-300">
                    <span className="font-mono text-sm text-violet-300">0{i + 1}</span>
                    <span className="leading-relaxed">{o}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="min-w-0 space-y-5 lg:flex-1 lg:pt-16">
            {STAGES.map((s, i) => (
              <Reveal key={s.title} variant="right" delay={i * 150}>
                <div className="spotlight group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                  <span className="font-mono text-xs tracking-widest text-cyan-300 uppercase">{s.tag}</span>
                  <h3 className="font-display mt-3 text-2xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-400">{s.body}</p>
                  <span className="font-display pointer-events-none absolute -right-2 -bottom-8 text-[120px] leading-none font-bold text-white/[0.04] transition-colors group-hover:text-white/[0.07]">
                    {i + 1}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
