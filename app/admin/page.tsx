
"use client";

import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Search,
  Download,
  Menu,
  X,
  ChevronRight,
  Eye,
  Clock3,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
  LogOut,
  Filter,
  ArrowUpRight,
} from "lucide-react";

type Member = {
  name: string;
  email: string;
  phone: string;
  receipt: string;
};

type Team = {
  id: string;
  name: string;
  project: string;
  members: Member[];
  status: "Verified" | "Pending" | "Rejected";
  submitted: string;
};

const initialTeams: Team[] = [
  {
    id: "IN-2026-001",
    name: "Quantum Minds",
    project: "Quantum Computing Optimizer",
    status: "Verified",
    submitted: "01 Dec 2026",
    members: [
      { name: "Rahul Sharma", email: "rahul@gmail.com", phone: "9876543210", receipt: "rahul_receipt.pdf" },
      { name: "Priya Nair", email: "priya@gmail.com", phone: "9876543211", receipt: "priya_receipt.pdf" },
      { name: "Arjun Kumar", email: "arjun@gmail.com", phone: "9876543212", receipt: "arjun_receipt.pdf" },
    ],
  },
  {
    id: "IN-2026-002",
    name: "Qubit Crew",
    project: "Quantum Cryptography",
    status: "Pending",
    submitted: "01 Dec 2026",
    members: [
      { name: "Ananya Rao", email: "ananya@gmail.com", phone: "9876543213", receipt: "ananya_receipt.pdf" },
      { name: "Karan Mehta", email: "karan@gmail.com", phone: "9876543214", receipt: "karan_receipt.pdf" },
      { name: "Sneha Das", email: "sneha@gmail.com", phone: "9876543215", receipt: "sneha_receipt.pdf" },
      { name: "Vikram Singh", email: "vikram@gmail.com", phone: "9876543216", receipt: "vikram_receipt.pdf" },
    ],
  },
  {
    id: "IN-2026-003",
    name: "Bit Builders",
    project: "Quantum Machine Learning",
    status: "Pending",
    submitted: "30 Nov 2026",
    members: [
      { name: "Dev Patel", email: "dev@gmail.com", phone: "9876543217", receipt: "dev_receipt.pdf" },
      { name: "Isha Verma", email: "isha@gmail.com", phone: "9876543218", receipt: "isha_receipt.pdf" },
      { name: "Rohan Shah", email: "rohan@gmail.com", phone: "9876543219", receipt: "rohan_receipt.pdf" },
    ],
  },
  {
    id: "IN-2026-004",
    name: "Schrodinger Squad",
    project: "Quantum Simulation",
    status: "Rejected",
    submitted: "30 Nov 2026",
    members: [
      { name: "Meera Iyer", email: "meera@gmail.com", phone: "9876543220", receipt: "meera_receipt.pdf" },
      { name: "Aditya Rao", email: "aditya@gmail.com", phone: "9876543221", receipt: "aditya_receipt.pdf" },
      { name: "Nikhil Jain", email: "nikhil@gmail.com", phone: "9876543222", receipt: "nikhil_receipt.pdf" },
    ],
  },
];

const statusStyles: Record<Team["status"], string> = {
  Verified: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Rejected: "bg-red-50 text-red-700",
};

export default function AdminDashboard() {
  const [teams, setTeams] = useState(initialTeams);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Team | null>(null);
  const [activeTab, setActiveTab] = useState("Overview");
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredTeams = useMemo(() => {
    return teams.filter((team) => {
      const matchesSearch =
        team.name.toLowerCase().includes(search.toLowerCase()) ||
        team.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = filter === "All" || team.status === filter;
      return matchesSearch && matchesStatus;
    });
  }, [teams, search, filter]);

  const verified = teams.filter((t) => t.status === "Verified").length;
  const pending = teams.filter((t) => t.status === "Pending").length;
  const totalMembers = teams.reduce((sum, t) => sum + t.members.length, 0);

  const exportCSV = () => {
    const rows = [
      ["Team ID", "Team Name", "Project", "Members", "Status", "Submitted"],
      ...teams.map((t) => [
        t.id,
        t.name,
        t.project,
        String(t.members.length),
        t.status,
        t.submitted,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${value.replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "intrino-registrations.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const updateStatus = (status: Team["status"]) => {
    if (!selected) return;

    setTeams((previous) =>
      previous.map((team) =>
        team.id === selected.id ? { ...team, status } : team
      )
    );

    setSelected({ ...selected, status });
  };

  const navigation = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Registrations", icon: Users },
    { name: "Payments", icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900">
      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              INTRINO
            </h1>
            <p className="text-xs text-slate-500">Event Administration</p>
          </div>
          <button
            className="lg:hidden"
            onClick={() => setMobileMenu(false)}
            aria-label="Close navigation"
          >
            <X size={21} />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.5px] text-slate-400">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                    setMobileMenu(false);
                    if (item.name === "Overview") setFilter("All");
                    if (item.name === "Registrations") setFilter("All");
                    if (item.name === "Payments") setFilter("Pending");
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                    activeTab === item.name
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon size={18} />
                  {item.name}
                  {item.name === "Payments" && (
                    <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-700">
                      {pending}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-100 p-4">
          <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
              A
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">Administrator</p>
              <p className="text-xs text-slate-500">Admin account</p>
            </div>
            <LogOut size={16} className="ml-auto text-slate-400" />
          </div>
        </div>
      </aside>

      <main className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
              onClick={() => setMobileMenu(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>
            <div>
              <p className="text-xs text-slate-400">Intrino / Admin</p>
              <h2 className="text-lg font-semibold">{activeTab}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-slate-500 sm:block">
              Quantum Learn-a-thon
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 font-semibold">
              A
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] space-y-7 p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm text-slate-500">Welcome back, Admin</p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight">
                {activeTab === "Payments"
                  ? "Payment reviews"
                  : activeTab === "Registrations"
                    ? "Team registrations"
                    : "Dashboard overview"}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Manage hackathon registrations and payment submissions.
              </p>
            </div>

            <button
              onClick={exportCSV}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              <Download size={17} />
              Export team list
            </button>
          </div>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Total teams",
                value: teams.length,
                icon: Users,
                note: "All registrations",
              },
              {
                label: "Total participants",
                value: totalMembers,
                icon: LayoutDashboard,
                note: "Across all teams",
              },
              {
                label: "Verified teams",
                value: verified,
                icon: CheckCircle2,
                note: "Payment verified",
              },
              {
                label: "Pending reviews",
                value: pending,
                icon: Clock3,
                note: "Awaiting review",
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-500">
                      {stat.label}
                    </p>
                    <Icon size={19} className="text-slate-400" />
                  </div>
                  <p className="mt-4 text-3xl font-bold tracking-tight">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{stat.note}</p>
                </div>
              );
            })}
          </section>

          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-semibold">Registered teams</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Review team details and payment status.
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search team or ID"
                    className="h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm outline-none focus:border-slate-400 sm:w-56"
                  />
                </div>

                <div className="relative">
                  <Filter
                    size={15}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-9 pr-8 text-sm outline-none focus:border-slate-400 sm:w-36"
                  >
                    <option value="All">All statuses</option>
                    <option value="Verified">Verified</option>
                    <option value="Pending">Pending</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Team</th>
                    <th className="px-5 py-4 font-semibold">Team ID</th>
                    <th className="px-5 py-4 font-semibold">Members</th>
                    <th className="px-5 py-4 font-semibold">Submitted</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                    <th className="px-5 py-4 text-right font-semibold">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredTeams.map((team) => (
                    <tr key={team.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4">
                        <p className="font-semibold">{team.name}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {team.project}
                        </p>
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-slate-500">
                        {team.id}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {team.members.length} members
                      </td>
                      <td className="px-5 py-4 text-slate-500">
                        {team.submitted}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[team.status]}`}
                        >
                          {team.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => setSelected(team)}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          <Eye size={15} />
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredTeams.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-12 text-center text-sm text-slate-400"
                      >
                        No teams match your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
              Showing {filteredTeams.length} of {teams.length} teams
            </div>
          </section>

          <p className="flex items-center gap-2 text-xs text-slate-400">
            <AlertCircle size={14} />
            Demonstration data only. Changes are not saved to a backend.
          </p>
        </div>
      </main>

      {selected && (
        <div className="fixed inset-0 z-[60] flex justify-end bg-black/30">
          <div
            className="absolute inset-0"
            onClick={() => setSelected(null)}
          />
          <section className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <p className="text-xs text-slate-400">Team registration</p>
                <h2 className="mt-1 text-xl font-bold">{selected.name}</h2>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 hover:bg-slate-100"
                aria-label="Close team details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 space-y-6 p-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Team ID</p>
                  <p className="mt-2 font-mono text-sm font-semibold">
                    {selected.id}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Payment status</p>
                  <p className="mt-2 text-sm font-semibold">
                    {selected.status}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold">Project information</h3>
                <p className="mt-2 text-sm text-slate-600">
                  {selected.project}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Submitted {selected.submitted}
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-semibold">
                  Team members ({selected.members.length})
                </h3>
                <div className="space-y-3">
                  {selected.members.map((member, index) => (
                    <div
                      key={member.email}
                      className="rounded-lg border border-slate-200 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold">
                          {index + 1}. {member.name}
                        </p>
                        <span className="text-xs text-slate-400">
                          Member {index + 1}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-slate-500">
                        {member.email}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {member.phone}
                      </p>
                      <div className="mt-3 flex items-center gap-2 rounded-md bg-slate-50 p-2 text-xs text-slate-600">
                        <FileSpreadsheet size={15} />
                        {member.receipt}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 p-4">
                <h3 className="text-sm font-semibold">Payment review</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Demonstration controls. No real receipt is verified here.
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <button
                    onClick={() => updateStatus("Verified")}
                    className="rounded-lg bg-emerald-600 px-2 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    Verify
                  </button>
                  <button
                    onClick={() => updateStatus("Pending")}
                    className="rounded-lg bg-amber-500 px-2 py-2.5 text-xs font-semibold text-white hover:bg-amber-600"
                  >
                    Pending
                  </button>
                  <button
                    onClick={() => updateStatus("Rejected")}
                    className="rounded-lg bg-red-600 px-2 py-2.5 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 p-5">
              <button
                onClick={() => setSelected(null)}
                className="w-full rounded-lg bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-700"
              >
                Close details
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
