import {
  BarChart3,
  Box,
  Brain,
  Cloud,
  Cpu,
  Glasses,
  Layers,
} from "lucide-react";
import { TECHNOLOGY_ECOSYSTEM } from "@/data/company";

const TECH_ICONS = [Layers, Box, Glasses, Cpu, Cloud, Brain, BarChart3];

export default function TechnologySection() {
  return (
    <section
      id="technology"
      className="border-t border-slate-200 bg-white py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#1d4ed8]">
            Physical World to Connected Digital World
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#0f2342]">
            Technology Ecosystem
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Core technology layers combined by Intrino to connect real-world environments with interactive digital systems.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TECHNOLOGY_ECOSYSTEM.map((item, idx) => {
            const Icon = TECH_ICONS[idx % TECH_ICONS.length];
            return (
              <div
                key={item.name}
                className="rounded-md border border-slate-200 bg-slate-50 p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-white text-[#1d4ed8] border border-slate-200">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-semibold text-[#0f2342]">
                    {item.name}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
