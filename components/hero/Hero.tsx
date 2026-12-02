import { asset } from "@/lib/asset";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { EVENT_INFO } from "@/data/event";
import QuantumField from "./QuantumField";

/** Static hero: the Earth stays put, no scroll-driven motion. */
export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#02030a] lg:h-[100svh] lg:min-h-[620px]">
      {/* ── space backdrop ─────────────────────────────── */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <QuantumField className="absolute inset-0 opacity-60" />
        <div className="absolute top-[-10%] right-[-10%] h-[60vh] w-[60vh] rounded-full bg-indigo-600/20 blur-[140px]" />
      </div>

      {/* ── Earth (NASA Blue Marble 2007, public domain) ── */}
      <div
        aria-hidden="true"
        className="earth-wrap pointer-events-none absolute left-1/2 -z-[5] aspect-square w-[150vw] max-w-[1500px] -translate-x-1/2 sm:w-[120vw] lg:w-[105vw]"
      >
        <div className="earth-atmosphere absolute inset-0 rounded-full" />
        <div className="relative h-full w-full overflow-hidden rounded-full">
          <Image src={asset("/images/earth.jpg")} alt="" fill priority sizes="(max-width: 640px) 150vw, 1500px" className="object-cover" />
          <div className="earth-shade absolute inset-0 rounded-full" />
        </div>
        <div className="earth-rim absolute inset-0 rounded-full" />
        <span className="sun-flare absolute" />
      </div>

      {/* bottom fade into the page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-[1] h-40 bg-gradient-to-b from-transparent to-[#05060f]" />

      {/* ── top: title left, pitch + actions right ── */}
      <div className="edge-x flex flex-col gap-8 pt-24 sm:pt-28 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <h1
          className="hero-in font-display min-w-0 shrink-0 text-[clamp(2.75rem,6.6vw,7rem)] leading-[0.92] font-medium tracking-tight text-white"
          style={{ animationDelay: "0ms" }}
        >
          Quantum
          <br />
          <span className="text-gradient whitespace-nowrap">Learn-A-Thon</span>
        </h1>

        <div className="hero-in flex max-w-md flex-col gap-6 lg:pb-3" style={{ animationDelay: "150ms" }}>
          <p className="text-base leading-relaxed text-slate-300">{EVENT_INFO.intro}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#register"
              className="group inline-flex items-center gap-2 rounded-xl border border-violet-400/70 bg-violet-500/15 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(139,92,246,0.8)] backdrop-blur transition hover:bg-violet-500/30"
            >
              Register your team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#tracks"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white backdrop-blur transition hover:border-white/35"
            >
              Explore the 8 tracks <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* ── middle: full-width QUANTUM over the Earth ── */}
      {/* soaks up spare height on tall screens once the watermark hits its size cap */}
      <div aria-hidden="true" className="hidden grow basis-0 lg:block" />
      <div className="edge-x flex min-h-[16vh] shrink basis-0 grow-[1000] items-end pt-4 lg:max-h-[21vw] lg:min-h-[90px] lg:pt-5" aria-hidden="true">
        {/* on desktop the word fills the space left between title and credits, always edge to edge */}
        <svg
          viewBox="0 0 1000 205"
          preserveAspectRatio="none"
          className="hero-in pointer-events-none block aspect-[1000/205] w-full overflow-visible select-none lg:aspect-auto lg:h-full"
          style={{ animationDelay: "250ms" }}
        >
          <defs>
            <linearGradient id="wm-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(191,219,254)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="rgb(191,219,254)" stopOpacity="0.14" />
            </linearGradient>
          </defs>
          {/* textLength pins the word exactly to the gutter edges at every screen width */}
          <text
            x="0"
            y="168"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#wm-fill)"
            stroke="rgba(191,219,254,0.45)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            className="font-display"
            style={{ fontSize: 232, fontWeight: 700, letterSpacing: "-0.02em" }}
          >
            QUANTUM
          </text>
        </svg>
      </div>

      {/* ── bottom: credits (Intrino first) + key facts ── */}
      <div className="edge-x flex flex-col gap-4 pt-6 pb-6 lg:flex-row lg:items-stretch lg:justify-end">
        <div className="hero-in flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "350ms" }}>
          <a
            href="#about-intrino"
            className="group relative flex min-w-0 flex-col justify-between gap-3 overflow-hidden rounded-2xl border border-cyan-300/35 bg-[#05060f]/70 p-4 backdrop-blur-md transition-colors hover:border-cyan-300/70 sm:w-64"
          >
            <span aria-hidden="true" className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-cyan-400/25 blur-2xl" />
            <p className="relative text-[10px] tracking-[0.18em] text-cyan-200 uppercase">Official sponsor</p>
            <Image src={asset("/images/intrino/intrino-logo.png")} alt="Intrino" width={140} height={35} className="relative h-7 w-auto self-start" />
            <p className="relative text-xs leading-relaxed text-slate-300">Turning physical worlds into intelligent, interactive experiences.</p>
          </a>
          <div className="flex min-w-0 flex-col justify-center gap-3 rounded-2xl border border-white/10 bg-[#05060f]/70 p-4 backdrop-blur-md sm:max-w-sm">
            <div>
              <p className="text-[10px] tracking-[0.18em] text-slate-500 uppercase">An event by</p>
              <p className="text-sm font-medium text-white">{EVENT_INFO.organizer}</p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.18em] text-slate-500 uppercase">In collaboration with</p>
              <p className="text-sm font-medium text-white">{EVENT_INFO.collaborator}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
