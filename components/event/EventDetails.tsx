import { Calendar, Building2, Users, Layers } from "lucide-react";
import { EVENT_INFO } from "@/data/event";

const HIGHLIGHT_ICONS = [Layers, Calendar, Users, Building2];

export default function EventDetails() {
  return (
    <>
      <section
        id="top"
        className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#1d4ed8]">
            {EVENT_INFO.sponsorLine}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0f2342] sm:text-4xl">
            {EVENT_INFO.title}
          </h1>
          <p className="mt-1 text-lg font-medium text-slate-700">
            {EVENT_INFO.subtitle}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            {EVENT_INFO.intro}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#register"
              className="inline-flex items-center rounded-md bg-[#0f2342] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1a3660]"
            >
              Register Your Team
            </a>
            <a
              href="#schedule"
              className="inline-flex items-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              View Event Schedule
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EVENT_INFO.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <div
                  key={item.label}
                  className="rounded-md border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <Icon className="h-4 w-4 text-[#1d4ed8]" />
                    <span>{item.label}</span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-slate-900">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="event-details" className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-[#0f2342]">Event Details</h2>

          <div className="mt-6 grid gap-8 lg:grid-cols-5">
            <div className="space-y-4 lg:col-span-3">
              <h3 className="text-base font-semibold text-slate-900">
                Event Overview
              </h3>
              <p className="text-base leading-relaxed text-slate-700">
                {EVENT_INFO.officialDescription}
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                Participants begin with the online preliminary round on the 14th.
                Shortlisted teams advance to the offline final round at VIT Chennai
                on the 15th, where solutions are reviewed and final winners are
                selected.
              </p>
            </div>

            <div className="rounded-md border border-slate-200 bg-slate-50 p-6 lg:col-span-2">
              <h3 className="text-base font-semibold text-[#0f2342]">
                Key Objectives
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
                {EVENT_INFO.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8]" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
