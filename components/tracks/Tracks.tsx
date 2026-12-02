"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { TRACKS, type Track } from "@/data/tracks";
import TrackVisual from "./TrackVisual";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

function TrackDetail({ track }: { track: Track }) {
  return (
    <div
      key={track.id}
      className="spotlight relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-3 duration-500 sm:p-8"
      style={{ ["--accent" as string]: track.accent }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-25 blur-3xl"
        style={{ background: track.accent }}
      />

      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] uppercase" style={{ color: track.accent }}>
            Track {track.number} · {track.short}
          </p>
          <h3 className="font-display mt-2 text-2xl font-semibold text-white sm:text-3xl">
            {track.title}
          </h3>
          <p className="mt-2 text-sm text-slate-400">{track.tagline}</p>
        </div>
        <div
          className="h-28 w-full shrink-0 rounded-xl border border-white/10 bg-[#05060f]/80 p-2 sm:w-44"
          style={{ color: track.accent }}
        >
          <TrackVisual kind={track.visual} className="h-full w-full" />
        </div>
      </div>

      <div className="relative mt-7">
        <h4 className="text-xs font-semibold tracking-[0.18em] text-slate-500 uppercase">
          Problem statement
        </h4>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{track.problem}</p>
      </div>

      <div className="relative mt-7">
        <h4 className="text-xs font-semibold tracking-[0.18em] text-slate-500 uppercase">
          Key visual requirements
        </h4>
        <ul className="mt-3 space-y-3">
          {track.requirements.map((req) => (
            <li key={req} className="flex gap-3 text-sm leading-relaxed text-slate-300">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: track.accent }} />
              <span>{req}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-7 flex flex-wrap gap-2">
        {track.concepts.map((c) => (
          <span
            key={c}
            className="rounded-full border px-3 py-1 text-xs text-slate-200"
            style={{ borderColor: `${track.accent}55`, background: `${track.accent}12` }}
          >
            {c}
          </span>
        ))}
      </div>

      <a
        href="#register"
        className="group relative mt-8 inline-flex items-center gap-2 text-sm font-medium text-white"
      >
        Build for this track
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  );
}

export default function Tracks() {
  const [activeId, setActiveId] = useState(TRACKS[0].id);
  const active = TRACKS.find((t) => t.id === activeId) ?? TRACKS[0];

  return (
    <section id="tracks" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Problem statements"
          title={
            <>
              Eight tracks. <span className="text-gradient">Pick your quantum frontier.</span>
            </>
          }
          description="Every track asks for an interactive, visual way to learn a quantum concept. Choose a track to read its problem statement and what judges will look for."
        />

        <div className="mt-14 flex flex-col gap-6 lg:flex-row">
          <Reveal className="min-w-0 lg:w-5/12 lg:shrink-0">
            <div role="tablist" aria-label="Hackathon tracks" className="flex flex-col gap-2">
              {TRACKS.map((track) => {
                const isActive = track.id === active.id;
                return (
                  <div key={track.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="track-panel"
                      onClick={() => setActiveId(track.id)}
                      className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-all duration-300 ${
                        isActive
                          ? "border-white/20 bg-white/[0.06]"
                          : "border-white/5 bg-white/[0.015] hover:border-white/15 hover:bg-white/[0.04]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-1 transition-opacity duration-300"
                        style={{ background: track.accent, opacity: isActive ? 1 : 0 }}
                      />
                      <span
                        className="font-mono text-sm transition-colors"
                        style={{ color: isActive ? track.accent : "#64748b" }}
                      >
                        {track.number}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[15px] font-medium text-white">
                          {track.title}
                        </span>
                        <span className="block truncate text-xs text-slate-500">{track.tagline}</span>
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                          isActive ? "translate-x-0 text-white" : "-translate-x-1 text-slate-600 group-hover:translate-x-0"
                        }`}
                      />
                    </button>
                    {isActive && (
                      <div className="mt-3 mb-2 lg:hidden">
                        <TrackDetail track={track} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="hidden min-w-0 lg:block lg:flex-1" delay={120}>
            <div id="track-panel" role="tabpanel" className="sticky top-24">
              <TrackDetail track={active} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
