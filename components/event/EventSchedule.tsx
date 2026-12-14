"use client";

import { useEffect, useState } from "react";
import { Award, CheckCircle2, ClipboardCheck, Clock, MapPin, PlayCircle, Radio } from "lucide-react";
import { EVENT_MILESTONES, type Milestone } from "@/data/event";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

const ICONS = [ClipboardCheck, PlayCircle, Clock, CheckCircle2, MapPin, Award];
const TIMES = EVENT_MILESTONES.map((m) => new Date(m.at).getTime());
const N = EVENT_MILESTONES.length;
/** Index of the first milestone that belongs to the event itself (after registration). */
const EVENT_START = Math.max(0, EVENT_MILESTONES.findIndex((m) => m.phase !== "Registration"));

const PHASE_STYLE: Record<Milestone["phase"], { badge: string; label: string; doneIcon: string; accent: string; dot: string }> = {
  Registration: { badge: "bg-amber-300/10 text-amber-200", label: "Registration", doneIcon: "bg-amber-300 text-slate-950", accent: "#fcd34d", dot: "bg-amber-300" },
  "Online Preliminaries": { badge: "bg-cyan-400/10 text-cyan-200", label: "Online", doneIcon: "bg-cyan-300 text-slate-950", accent: "#22d3ee", dot: "bg-cyan-300" },
  "Offline Finals": { badge: "bg-fuchsia-400/10 text-fuchsia-200", label: "Offline", doneIcon: "bg-fuchsia-400 text-slate-950", accent: "#e879f9", dot: "bg-fuchsia-400" },
};

type Status = "done" | "next" | "upcoming";

/** Current time, refreshed every 30 s. `null` until mounted so SSR and client agree. */
function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function statusOf(i: number, now: number | null): Status {
  if (now === null) return "upcoming";
  if (now >= TIMES[i]) return "done";
  const firstPending = TIMES.findIndex((t) => now < t);
  return i === firstPending ? "next" : "upcoming";
}

/** How far along the stretch from milestone i to i+1 we are (0–1). */
function segmentFill(i: number, now: number | null) {
  if (now === null) return 0;
  const a = TIMES[i];
  const b = TIMES[i + 1];
  return Math.min(1, Math.max(0, (now - a) / (b - a)));
}

function formatLeft(ms: number) {
  const m = Math.max(0, Math.round(ms / 60000));
  const d = Math.floor(m / 1440);
  const h = Math.floor((m % 1440) / 60);
  const mm = m % 60;
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${mm}m`;
  return `${mm}m`;
}

function LiveStatus({ now }: { now: number | null }) {
  let label = "Loading schedule…";
  let detail = "—";
  let live = false;
  // Secondary line: the registration deadline, shown only while registration is open.
  let regNote: string | null = null;
  if (now !== null) {
    const next = TIMES.findIndex((t) => now < t);
    if (next === -1) {
      label = "Event concluded";
      detail = "Thanks for participating";
    } else if (next <= EVENT_START) {
      // Before the event: always count down to the event itself (14 Dec, 8:00 AM),
      // never to the registration deadline.
      label = "Event starts in";
      detail = formatLeft(TIMES[EVENT_START] - now);
      regNote = next < EVENT_START ? `Registration closes in ${formatLeft(TIMES[0] - now)}` : "Registration closed";
    } else {
      live = true;
      label = `Live · next: ${EVENT_MILESTONES[next].title}`;
      detail = `in ${formatLeft(TIMES[next] - now)}`;
    }
  }
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
          live ? "bg-emerald-400/15 text-emerald-300" : "bg-violet-400/15 text-violet-200"
        }`}
      >
        {live && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/20" />}
        <Radio className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="font-display text-xl font-semibold text-white">{detail}</p>
        {regNote && (
          <p className="mt-1 flex items-center gap-1.5 text-xs text-amber-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            {regNote}
          </p>
        )}
      </div>
    </div>
  );
}

function MilestoneCard({ m, index, status }: { m: Milestone; index: number; status: Status }) {
  const Icon = ICONS[index % ICONS.length];
  const style = PHASE_STYLE[m.phase];
  const done = status === "done";
  const next = status === "next";
  return (
    <div
      className={`spotlight relative flex h-full flex-col rounded-2xl border p-5 transition-all duration-700 ${
        done
          ? "border-white/15 bg-white/[0.06] shadow-[0_10px_40px_-15px_rgba(139,92,246,0.55)]"
          : next
            ? "border-cyan-300/40 bg-cyan-300/[0.04] shadow-[0_10px_40px_-15px_rgba(34,211,238,0.5)]"
            : "border-white/5 bg-white/[0.02]"
      }`}
      style={{ ["--accent" as string]: style.accent }}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-700 ${
            done ? style.doneIcon : "bg-white/5 text-slate-400"
          }`}
        >
          <Icon className="h-4 w-4" />
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${
            done ? "bg-white/10 text-white" : next ? "bg-cyan-300 text-slate-950" : style.badge
          }`}
        >
          {done ? "Done" : next ? "Up next" : style.label}
        </span>
      </div>
      <p className="mt-4 font-mono text-xs text-violet-200">{m.dateTime}</p>
      <h3 className="font-display mt-1 text-lg leading-snug font-semibold text-white">{m.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{m.description}</p>
    </div>
  );
}

function Node({ step, status, className = "" }: { step: string; status: Status; className?: string }) {
  return (
    <span
      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-[11px] font-semibold transition-all duration-700 ${className} ${
        status === "done"
          ? "border-white bg-violet-500 text-white shadow-[0_0_24px_rgba(167,139,250,0.9)]"
          : status === "next"
            ? "animate-pulse border-cyan-300 bg-[#05060f] text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.6)]"
            : "border-white/20 bg-[#05060f] text-slate-500"
      }`}
    >
      {step}
    </span>
  );
}

/* ---------- Desktop (xl+): horizontal winding road ---------- */

// N equal columns: node i sits at the centre of column i; even milestones above (y=30), odd below (y=90).
const COL = 1000 / N;
const NODE_X = EVENT_MILESTONES.map((_, i) => (i + 0.5) * COL);
const NODE_Y = EVENT_MILESTONES.map((_, i) => (i % 2 === 0 ? 30 : 90));
const BEND = COL / 2;
const LEAD_IN = `M0 60 C${NODE_X[0] / 2} 60 ${NODE_X[0] / 2} ${NODE_Y[0]} ${NODE_X[0]} ${NODE_Y[0]}`;
const LAST_X = NODE_X[N - 1];
const LAST_Y = NODE_Y[N - 1];
const LEAD_OUT = `M${LAST_X} ${LAST_Y} C${(LAST_X + 1000) / 2} ${LAST_Y} ${(LAST_X + 1000) / 2} 60 1000 60`;
const segPath = (i: number) =>
  `M${NODE_X[i]} ${NODE_Y[i]} C${NODE_X[i] + BEND} ${NODE_Y[i]} ${NODE_X[i + 1] - BEND} ${NODE_Y[i + 1]} ${NODE_X[i + 1]} ${NODE_Y[i + 1]}`;
const SEGMENTS = Array.from({ length: N - 1 }, (_, i) => segPath(i));
const ROAD = [LEAD_IN, ...SEGMENTS, LEAD_OUT].join(" ");

function GlowPath({ d, fill }: { d: string; fill: number }) {
  return (
    <path
      d={d}
      pathLength={1}
      stroke="url(#road-grad)"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
      strokeDasharray="1 1"
      strokeDashoffset={1 - fill}
      opacity={fill > 0 ? 1 : 0}
      className="transition-[stroke-dashoffset] duration-1000 drop-shadow-[0_0_8px_rgba(167,139,250,0.8)]"
    />
  );
}

function DesktopRoadmap({ now }: { now: number | null }) {
  const started = now !== null && now >= TIMES[0];
  const finished = now !== null && now >= TIMES[N - 1];

  const row = (top: boolean) => (
    <div className="flex">
      {EVENT_MILESTONES.map((m, i) => {
        const show = top ? i % 2 === 0 : i % 2 === 1;
        return (
          <div key={m.step} className={`flex flex-1 basis-0 px-2 ${top ? "items-end" : "items-start"}`}>
            {show && (
              <Reveal variant={top ? "up" : "scale"} delay={i * 80} className="w-full">
                <MilestoneCard m={m} index={i} status={statusOf(i, now)} />
              </Reveal>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="mt-14 hidden xl:block">
      {row(true)}

      <div className="relative h-32">
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="road-grad" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fcd34d" />
              <stop offset="22%" stopColor="#22d3ee" />
              <stop offset="60%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#e879f9" />
            </linearGradient>
          </defs>
          <path d={ROAD} stroke="rgba(255,255,255,0.06)" strokeWidth="22" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path d={ROAD} stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" strokeDasharray="6 8" fill="none" vectorEffect="non-scaling-stroke" />
          <GlowPath d={LEAD_IN} fill={started ? 1 : 0} />
          {SEGMENTS.map((d, i) => (
            <GlowPath key={i} d={d} fill={segmentFill(i, now)} />
          ))}
          <GlowPath d={LEAD_OUT} fill={finished ? 1 : 0} />
        </svg>

        {EVENT_MILESTONES.map((m, i) => {
          const top = i % 2 === 0;
          const s = statusOf(i, now);
          return (
            <div key={m.step} className="absolute inset-y-0" style={{ left: `${((i + 0.5) * 100) / N}%` }} aria-hidden="true">
              <span
                className={`absolute left-0 w-px -translate-x-1/2 transition-colors duration-700 ${s === "done" ? "bg-violet-300/70" : "bg-white/15"} ${
                  top ? "top-0 h-1/4" : "bottom-0 h-1/4"
                }`}
              />
              <Node step={m.step} status={s} className={`absolute left-0 -translate-x-1/2 -translate-y-1/2 ${top ? "top-1/4" : "top-3/4"}`} />
            </div>
          );
        })}
      </div>

      {row(false)}
    </div>
  );
}

/* ---------- Mobile, tablet & laptop (< xl): winding vertical path ---------- */

const DAY_LABEL: Record<Milestone["phase"], string> = {
  Registration: "Before the event · 11 Dec",
  "Online Preliminaries": "Day 1 · 14 Dec · Online",
  "Offline Finals": "Day 2 · 15 Dec · VIT Chennai",
};

function MobileRoadmap({ now }: { now: number | null }) {
  return (
    <div className="xl:hidden">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="seg-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
      </svg>
      <ol className="mt-12 flex max-w-3xl flex-col">
        {EVENT_MILESTONES.map((m, i) => {
          const s = statusOf(i, now);
          const fill = i < N - 1 ? segmentFill(i, now) : 0;
          const last = i === N - 1;
          const curve = i % 2 === 0 ? "M20 0 C38 30 38 70 20 100" : "M20 0 C2 30 2 70 20 100";
          const dayLabel = i === 0 || EVENT_MILESTONES[i - 1].phase !== m.phase ? DAY_LABEL[m.phase] : null;

          return (
            <li key={m.step} className="flex gap-4 sm:gap-6">
              <div className="flex w-10 shrink-0 flex-col items-center" aria-hidden="true">
                <Node step={m.step} status={s} className={`relative z-10 shrink-0 ${dayLabel ? "mt-11" : "mt-5"}`} />
                {!last && (
                  <svg viewBox="0 0 40 100" preserveAspectRatio="none" className="-my-1 w-10 flex-1">
                    <path d={curve} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
                    <path
                      d={curve}
                      pathLength={1}
                      fill="none"
                      stroke="url(#seg-grad)"
                      strokeWidth="3"
                      strokeDasharray="1 1"
                      strokeDashoffset={1 - fill}
                      opacity={fill > 0 ? 1 : 0}
                      className="transition-[stroke-dashoffset] duration-1000"
                    />
                  </svg>
                )}
              </div>

              <Reveal variant="right" delay={60} className={`min-w-0 flex-1 ${last ? "" : "pb-6"}`}>
                {dayLabel && <p className="mb-2 font-mono text-[11px] tracking-[0.18em] text-slate-500 uppercase">{dayLabel}</p>}
                <MilestoneCard m={m} index={i} status={s} />
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function EventSchedule() {
  const now = useNow();
  return (
    <section id="schedule" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Roadmap · live"
            title={
              <>
                From sign-up to finals. <span className="text-gradient">Six milestones.</span>
              </>
            }
            description="Registration closes on 11 December. Round 1 runs online on 14 December, and the 12 shortlisted teams meet at VIT Chennai on 15 December."
          />
          <Reveal delay={200} className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <LiveStatus now={now} />
            <div className="flex flex-col justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-xs text-slate-400">
              {(["Registration", "Online Preliminaries", "Offline Finals"] as const).map((p) => (
                <span key={p} className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${PHASE_STYLE[p].dot}`} />
                  {p === "Registration" ? "11 Dec · Registration closes" : p === "Online Preliminaries" ? "14 Dec · Online preliminaries" : "15 Dec · Offline finals"}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
        <DesktopRoadmap now={now} />
        <MobileRoadmap now={now} />
      </div>
    </section>
  );
}
