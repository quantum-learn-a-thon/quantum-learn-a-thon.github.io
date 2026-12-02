import { asset } from "@/lib/asset";
import Image from "next/image";
import {
  ArrowUpRight,
  BarChart3,
  Box,
  Brain,
  Building2,
  Cloud,
  Cpu,
  Factory,
  Glasses,
  GraduationCap,
  HardHat,
  HeartPulse,
  Landmark,
  Layers,
  Presentation,
  Ruler,
} from "lucide-react";
import {
  CLIENT_LOGOS,
  COMPANY_CTA,
  COMPANY_OVERVIEW,
  COMPANY_SERVICES,
  COMPANY_VISUALS,
  INDUSTRIES_SERVED,
  SMART_LAB_DOMAINS,
  SMART_LAB_STEPS,
  SMART_LABS_INTRO,
  TECHNOLOGY_ECOSYSTEM,
} from "@/data/company";
import Reveal from "@/components/motion/Reveal";
import Counter from "@/components/motion/Counter";
import AutoScroller from "@/components/motion/AutoScroller";
import SectionHeading from "@/components/common/SectionHeading";

const TECH_ICONS = [Layers, Box, Glasses, Cpu, Cloud, Brain, BarChart3];
const INDUSTRY_ICONS = [Factory, Ruler, GraduationCap, Building2, HeartPulse, HardHat, Presentation, Landmark];

function SubHeading({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <Reveal>
      <h3 className={`font-display text-2xl font-semibold text-white sm:text-3xl ${center ? "text-center" : ""}`}>{children}</h3>
    </Reveal>
  );
}

export default function CompanyDetails() {
  return (
    <section id="about-intrino" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[160px]" />

      <div className="container-x">
        {/* ── header ─────────────────────────────────────────── */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={`Official sponsor · ${COMPANY_OVERVIEW.locations}`}
            title={
              <>
                Powered by <span className="text-gradient">{COMPANY_OVERVIEW.name}</span>
              </>
            }
            description={COMPANY_OVERVIEW.tagline}
          />
          <Reveal delay={200} className="flex flex-wrap items-center gap-4">
            <span className="rounded-2xl bg-white/5 px-5 py-4 ring-1 ring-white/10">
              <Image src={asset("/images/intrino/intrino-logo.png")} alt="Intrino logo" width={150} height={38} className="h-8 w-auto" />
            </span>
            <a
              href={COMPANY_OVERVIEW.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:border-white/40"
            >
              {COMPANY_OVERVIEW.websiteLabel}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        {/* ── highlights ─────────────────────────────────────── */}
        <dl className="mt-14 flex flex-wrap gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
          {COMPANY_OVERVIEW.highlights.map((h, i) => (
            <Reveal key={h.value} delay={i * 80} className="grow basis-[calc(50%-1px)] bg-[#070914] p-6 sm:p-8 lg:basis-0">
              <dt>
                <Counter value={h.value} className="font-display text-3xl font-semibold text-white sm:text-4xl" />
              </dt>
              <dd className="mt-1 text-sm text-slate-400">{h.label}</dd>
            </Reveal>
          ))}
        </dl>

        {/* ── story · vision · mission ───────────────────────── */}
        <div className="mt-6 flex flex-col gap-6 lg:flex-row">
          <Reveal className="flex min-w-0 flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-9 lg:flex-[1.4]">
            <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">About Intrino</p>
            <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">{COMPANY_OVERVIEW.headline}</h3>
            {COMPANY_OVERVIEW.paragraphs.map((p) => (
              <p key={p} className="leading-relaxed text-slate-400">{p}</p>
            ))}
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {COMPANY_OVERVIEW.pillars.map((p) => (
                <span key={p} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{p}</span>
              ))}
            </div>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-6 lg:flex-1">
            {[
              { k: "Our vision", v: COMPANY_OVERVIEW.vision, tone: "from-cyan-400/15" },
              { k: "Our mission", v: COMPANY_OVERVIEW.mission, tone: "from-violet-500/15" },
            ].map((x, i) => (
              <Reveal key={x.k} delay={i * 120} className="flex flex-1">
                <div className={`flex w-full flex-col justify-center rounded-3xl border border-white/10 bg-gradient-to-br ${x.tone} to-transparent p-7`}>
                  <p className="font-mono text-xs tracking-widest text-violet-200 uppercase">{x.k}</p>
                  <p className="font-display mt-3 text-lg leading-relaxed text-white">{x.v}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ── technology ecosystem: physical → digital ───────── */}
        <div className="mt-24">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SubHeading>Technology ecosystem</SubHeading>
            <Reveal delay={100}>
              <p className="font-mono text-xs tracking-[0.18em] text-slate-500 uppercase">Physical world → connected digital world</p>
            </Reveal>
          </div>
          <div className="relative mt-8">
            <div aria-hidden="true" className="absolute top-7 right-0 left-0 hidden h-px bg-gradient-to-r from-cyan-400/0 via-violet-400/50 to-fuchsia-400/0 xl:block" />
            <ol className="relative flex flex-wrap gap-4">
              {TECHNOLOGY_ECOSYSTEM.map((t, i) => {
                const Icon = TECH_ICONS[i % TECH_ICONS.length];
                return (
                  <Reveal as="li" key={t.name} delay={i * 70} className="flex grow basis-[calc(50%-0.5rem)] sm:basis-[calc(33.333%-0.7rem)] lg:basis-[calc(25%-0.75rem)] xl:basis-0">
                    <div className="spotlight group flex w-full flex-col rounded-2xl border border-white/10 bg-[#070914] p-5 transition-colors hover:border-white/25">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-cyan-200 transition-colors group-hover:bg-cyan-300 group-hover:text-slate-950">
                        <Icon className="h-6 w-6" />
                      </span>
                      <h4 className="mt-4 text-sm font-semibold text-white">{t.name}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">{t.summary}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </div>

        {/* ── solutions & services (profile format: numbered two-column list) ── */}
        <div className="mt-24">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">Our solutions &amp; services</p>
          </Reveal>
          <SubHeading>What Intrino does</SubHeading>
          <ol className="mt-8 flex flex-wrap gap-3">
            {COMPANY_SERVICES.map((s, i) => (
              <Reveal
                as="li"
                key={s.number}
                delay={(i % 2) * 80 + Math.floor(i / 2) * 60}
                className="flex grow basis-full md:basis-[calc(50%-0.375rem)]"
              >
                <div className="group flex w-full items-start gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-cyan-300/30 hover:bg-white/[0.05] sm:p-6">
                  <span className="font-display w-10 shrink-0 bg-gradient-to-br from-cyan-300 to-violet-400 bg-clip-text text-2xl font-semibold text-transparent">
                    {s.number}
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-base font-semibold text-white">{s.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{s.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* ── smart labs & educational technology ─────────── */}
        <Reveal className="mt-24 block">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">Smart labs &amp; educational technology</p>
                <h3 className="font-display mt-3 text-2xl font-semibold text-white sm:text-3xl">{SMART_LABS_INTRO}</h3>
              </div>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {SMART_LAB_DOMAINS.map((d) => (
                <li key={d} className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">{d}</li>
              ))}
            </ul>
            <ol className="relative mt-10 flex flex-wrap gap-3">
              <span aria-hidden="true" className="absolute top-6 right-[8%] left-[8%] hidden h-px bg-gradient-to-r from-cyan-400/40 via-violet-400/40 to-fuchsia-400/40 xl:block" />
              {SMART_LAB_STEPS.map((st) => (
                <li key={st.step} className="relative flex grow basis-[calc(50%-0.375rem)] flex-col items-center rounded-2xl border border-white/10 bg-[#070914] p-5 text-center sm:basis-[calc(33.333%-0.5rem)] xl:basis-0">
                  <span className="font-display flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-lg font-semibold text-white shadow-[0_0_24px_-4px_rgba(139,92,246,0.7)]">
                    {st.step}
                  </span>
                  <p className="mt-4 text-sm font-semibold text-white">{st.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{st.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {/* ── industries ───────────────────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.2em] text-violet-300 uppercase">Industries we serve</p>
          </Reveal>
          <SubHeading>From plants to campuses.</SubHeading>
          <ul className="mt-8 flex flex-wrap gap-3">
            {INDUSTRIES_SERVED.map((ind, i) => {
              const Icon = INDUSTRY_ICONS[i % INDUSTRY_ICONS.length];
              return (
                <Reveal as="li" key={ind.name} delay={i * 50} className="flex grow basis-full sm:basis-[calc(50%-0.375rem)] lg:basis-[calc(25%-0.6rem)]">
                  <div className="flex w-full gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">{ind.name}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{ind.detail}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>

      {/* ── gallery ─────────────────────────────────────────── */}
      <div className="mt-24">
        <div className="container-x mb-8 text-center">
          <SubHeading center>Out in the field, with industry and campuses</SubHeading>
          <Reveal delay={100}>
            <p className="mt-2 text-sm text-slate-400">Events · workshops · industry connect · recognition</p>
          </Reveal>
        </div>
        <AutoScroller
          label="Intrino projects and events"
          step={420}
          items={COMPANY_VISUALS.map((v) => (
            <figure key={v.src} className="relative h-56 w-72 overflow-hidden rounded-2xl border border-white/10 sm:h-64 sm:w-96">
              <Image src={v.src} alt={v.caption} fill sizes="384px" draggable={false} className="object-cover transition-transform duration-700 hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4 pt-10">
                <span className="block text-[11px] tracking-wider text-cyan-200 uppercase">{v.category}</span>
                <span className="text-sm font-medium text-white">{v.caption}</span>
              </figcaption>
            </figure>
          ))}
        />
      </div>

      {/* ── clients ─────────────────────────────────────────── */}
      <div className="mt-20">
        <div className="container-x mb-6 text-center">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.2em] text-slate-400 uppercase">Trusted by teams at</p>
          </Reveal>
        </div>
        <AutoScroller
          label="Intrino clients"
          reverse
          speed={30}
          step={240}
          gapClass="gap-4"
          items={CLIENT_LOGOS.map((c) => (
            <span key={c.name} className="flex h-20 w-44 items-center justify-center rounded-2xl bg-white px-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(34,211,238,0.6)] sm:h-24 sm:w-52">
              <Image src={c.src} alt={c.name} width={180} height={80} draggable={false} className="max-h-14 w-auto object-contain sm:max-h-16" />
            </span>
          ))}
        />
      </div>

      {/* ── closing CTA ─────────────────────────────────────── */}
      <div className="container-x mt-24">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/15 via-[#0b0f22] to-violet-600/20 p-8 sm:p-12">
            <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h3 className="font-display text-3xl font-semibold text-white sm:text-4xl">{COMPANY_CTA.title}</h3>
                <p className="mt-3 text-slate-300">{COMPANY_OVERVIEW.closingNote}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {COMPANY_CTA.traits.map((t) => (
                    <li key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200">{t}</li>
                  ))}
                </ul>
              </div>
              <a
                href={COMPANY_OVERVIEW.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition-shadow hover:shadow-[0_0_40px_rgba(34,211,238,0.6)] lg:self-center"
              >
                Visit {COMPANY_OVERVIEW.websiteLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
