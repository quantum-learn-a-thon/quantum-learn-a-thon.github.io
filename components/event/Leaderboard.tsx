import { SHORTLISTED_TEAMS } from "@/data/event";

export default function Leaderboard() {
  return (
    <section id="leaderboard" className="border-t border-slate-200 bg-white py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-[#0f2342]">
            Leaderboard & Shortlisted Teams
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Teams shortlisted from the online preliminary round for Round 2 (Offline Finals).
          </p>
        </div>

        <div className="mt-8 overflow-x-auto rounded-md border border-slate-200">
          <table className="w-full min-w-[420px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                <th scope="col" className="w-16 px-4 py-3">
                  #
                </th>
                <th scope="col" className="px-4 py-3">
                  Team Name
                </th>
                <th scope="col" className="px-4 py-3">
                  College Name
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {SHORTLISTED_TEAMS.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-10 text-center text-sm text-slate-500"
                  >
                    Shortlisted teams will be announced here.
                  </td>
                </tr>
              ) : (
                SHORTLISTED_TEAMS.map((team, idx) => (
                  <tr key={`${team.teamName}-${idx}`}>
                    <td className="px-4 py-3 font-medium text-slate-500">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {team.teamName}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {team.collegeName}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
