import { GraduationCap, Phone } from "lucide-react";
import { FACULTY_COORDINATORS, POINT_OF_CONTACT } from "@/data/event";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

export default function ContactSection() {
  return (
    <section id="contact" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-600/15 p-8 sm:p-14">
          <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40" />
          <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:*:flex-1">
            <SectionHeading
              eyebrow="Point of contact"
              title={<>Need help? <span className="text-gradient">Reach your coordinator.</span></>}
              description="Questions about the schedule, participation or logistics, call the event coordinators."
            />
            <div className="flex flex-col gap-4 sm:flex-row sm:*:flex-1">
              {POINT_OF_CONTACT.map((p, i) => (
                <Reveal key={p.name} delay={i * 120} variant="scale">
                  <a
                    href={`tel:${p.phone}`}
                    className="spotlight group block rounded-2xl border border-white/10 bg-[#05060f]/70 p-6 backdrop-blur transition-transform hover:-translate-y-1"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 font-display text-lg font-semibold text-white">
                      {p.name[0]}
                    </span>
                    <h3 className="font-display mt-5 text-xl font-semibold text-white">{p.name}</h3>
                    <p className="text-sm text-slate-400">{p.role}</p>
                    <p className="mt-4 flex items-center gap-2 font-mono text-sm text-cyan-200 group-hover:text-white">
                      <Phone className="h-4 w-4" /> {p.phone}
                    </p>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.02] p-8 sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
            <div className="lg:w-1/3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Faculty coordinators</p>
              <h3 className="font-display mt-3 text-2xl font-semibold text-white">
                SCOPE, VIT Chennai
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                School of Computer Science and Engineering
              </p>
            </div>
            <ul className="flex flex-1 flex-col gap-4 md:flex-row md:*:flex-1">
              {FACULTY_COORDINATORS.map((f, i) => (
                <Reveal
                  key={f.name}
                  as="li"
                  delay={i * 100}
                  variant="scale"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#05060f]/70 p-5"
                >
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-violet-400/40 bg-violet-500/10 text-violet-200">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-display text-base font-semibold text-white">{f.name}</span>
                      <span className="block text-sm text-slate-400">{f.school}, VIT Chennai</span>
                    </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
