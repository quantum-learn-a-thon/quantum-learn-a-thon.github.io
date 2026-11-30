import { Award, Briefcase, Trophy } from "lucide-react";
import { PRIZE_TIERS } from "@/data/event";

const PRIZE_ICONS = [Briefcase, Trophy, Award];

export default function PrizePool() {
  return (
    <section id="prizes" className="border-t border-slate-200 bg-white py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-[#0f2342]">Prize Pool</h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Recognition and awards for the top-performing teams in the final round.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PRIZE_TIERS.map((tier, index) => {
            const Icon = PRIZE_ICONS[index % PRIZE_ICONS.length];
            const isFirst = index === 0;

            return (
              <div
                key={tier.rank}
                className={`rounded-md border p-6 ${
                  isFirst
                    ? "border-[#0f2342] bg-slate-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-md ${
                      isFirst
                        ? "bg-[#0f2342] text-white"
                        : "bg-slate-100 text-[#0f2342]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Position 0{index + 1}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {tier.rank}
                </h3>
                <p className="mt-2 text-base font-semibold text-[#1d4ed8]">
                  {tier.reward}
                </p>
                <p className="mt-1.5 text-sm text-slate-600">{tier.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
