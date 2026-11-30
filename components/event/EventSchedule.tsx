import {
  Award,
  CheckCircle2,
  Clock,
  Flag,
  MapPin,
  PlayCircle,
} from "lucide-react";
import { EVENT_MILESTONES, type Milestone } from "@/data/event";

const MILESTONE_ICONS = [PlayCircle, Clock, CheckCircle2, MapPin, Award];

function MilestoneCard({
  milestone,
  iconIndex,
}: {
  milestone: Milestone;
  iconIndex: number;
}) {
  const Icon = MILESTONE_ICONS[iconIndex % MILESTONE_ICONS.length];
  const isOffline = milestone.phase === "Offline Finals";

  return (
    <div className="rounded-md border border-slate-200 bg-white p-4 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${
            isOffline
              ? "bg-blue-50 text-[#1d4ed8]"
              : "bg-slate-100 text-[#0f2342]"
          }`}
        >
          {milestone.phase}
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0f2342] text-white">
          <Icon className="h-3.5 w-3.5" />
        </span>
      </div>

      <p className="mt-2.5 text-xs font-semibold uppercase tracking-wide text-[#1d4ed8]">
        {milestone.dateTime}
      </p>
      <h3 className="mt-1 text-sm font-semibold text-slate-900">
        {milestone.step}. {milestone.title}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-slate-600">
        {milestone.description}
      </p>
    </div>
  );
}

export default function EventSchedule() {
  const topMilestones = [
    EVENT_MILESTONES[0],
    null,
    EVENT_MILESTONES[2],
    null,
    EVENT_MILESTONES[4],
  ];
  const bottomMilestones = [
    null,
    EVENT_MILESTONES[1],
    null,
    EVENT_MILESTONES[3],
    null,
  ];

  return (
    <section id="schedule" className="border-t border-slate-200 bg-slate-50 py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#0f2342]">
              Event Schedule & Roadmap
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Five key milestones across the online preliminary round and offline
              finals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0f2342]" />
              Online Preliminaries (14th)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1d4ed8]" />
              Offline Finals (15th)
            </span>
          </div>
        </div>

        {/* Desktop & Tablet Winding Road Roadmap (matching Roadmap reference layout) */}
        <div className="mt-10 hidden md:block">
          {/* Top Row: Milestones 01, 03, 05 */}
          <div className="grid grid-cols-5 items-end gap-3">
            {topMilestones.map((milestone, idx) => (
              <div key={`top-${idx}`}>
                {milestone ? (
                  <MilestoneCard milestone={milestone} iconIndex={idx} />
                ) : null}
              </div>
            ))}
          </div>

          {/* Winding Road SVG with dashed centerline and vertical stems */}
          <div className="w-full">
            <svg
              viewBox="0 0 1000 180"
              className="h-36 w-full"
              role="img"
              aria-label="Event schedule winding road connecting 5 milestones"
              preserveAspectRatio="none"
            >
              {/* Vertical stems connecting cards to road */}
              <line x1="100" y1="0" x2="100" y2="65" stroke="#0f2342" strokeWidth="3" />
              <line x1="300" y1="180" x2="300" y2="115" stroke="#0f2342" strokeWidth="3" />
              <line x1="500" y1="0" x2="500" y2="65" stroke="#0f2342" strokeWidth="3" />
              <line x1="700" y1="180" x2="700" y2="115" stroke="#1d4ed8" strokeWidth="3" />
              <line x1="900" y1="0" x2="900" y2="65" stroke="#1d4ed8" strokeWidth="3" />

              {/* Winding Asphalt Road */}
              <path
                d="M 0 90 Q 100 40, 200 90 Q 300 140, 400 90 Q 500 40, 600 90 Q 700 140, 800 90 Q 900 40, 1000 90"
                fill="none"
                stroke="#334155"
                strokeWidth="36"
                strokeLinecap="round"
              />

              {/* Dashed Road Centerline */}
              <path
                d="M 0 90 Q 100 40, 200 90 Q 300 140, 400 90 Q 500 40, 600 90 Q 700 140, 800 90 Q 900 40, 1000 90"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="2.5"
                strokeDasharray="12 10"
              />

              {/* Road Milestone Junction Pins */}
              <circle cx="100" cy="65" r="8" fill="#0f2342" stroke="#ffffff" strokeWidth="3" />
              <circle cx="300" cy="115" r="8" fill="#0f2342" stroke="#ffffff" strokeWidth="3" />
              <circle cx="500" cy="65" r="8" fill="#0f2342" stroke="#ffffff" strokeWidth="3" />
              <circle cx="700" cy="115" r="8" fill="#1d4ed8" stroke="#ffffff" strokeWidth="3" />
              <circle cx="900" cy="65" r="8" fill="#1d4ed8" stroke="#ffffff" strokeWidth="3" />
            </svg>
          </div>

          {/* Bottom Row: Milestones 02, 04 */}
          <div className="grid grid-cols-5 items-start gap-3">
            {bottomMilestones.map((milestone, idx) => (
              <div key={`bottom-${idx}`}>
                {milestone ? (
                  <MilestoneCard milestone={milestone} iconIndex={idx} />
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Chronological Road Timeline */}
        <div className="relative mt-8 space-y-5 pl-8 md:hidden">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-2 rounded-full bg-slate-700"
          />
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[15px] w-0 border-l-2 border-dashed border-slate-200"
          />

          {EVENT_MILESTONES.map((milestone, idx) => {
            const isOffline = milestone.phase === "Offline Finals";
            return (
              <div key={milestone.step} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-5 -left-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white ${
                    isOffline ? "bg-[#1d4ed8]" : "bg-[#0f2342]"
                  }`}
                >
                  <Flag className="h-2.5 w-2.5 text-white" />
                </span>
                <MilestoneCard milestone={milestone} iconIndex={idx} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
