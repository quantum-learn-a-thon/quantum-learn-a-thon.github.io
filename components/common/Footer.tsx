import { asset } from "@/lib/asset";
import Image from "next/image";
import { COMPANY_OVERVIEW } from "@/data/company";
import { EVENT_INFO } from "@/data/event";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Roadmap", href: "#schedule" },
  { label: "Prizes", href: "#prizes" },
  { label: "Register", href: "#register" },
  { label: "FAQ", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="container-x pt-16 pb-10">
        <div className="flex flex-col gap-10 md:flex-row md:*:flex-1">
          <div>
            <p className="font-display text-lg font-semibold text-white">{EVENT_INFO.title}</p>
            <p className="mt-1 text-xs text-slate-400">by {EVENT_INFO.organizer}</p>
            <p className="text-xs text-slate-400">with {EVENT_INFO.collaborator}</p>
            <p className="mt-4 text-sm text-slate-400">14 Dec 2026 online · 15 Dec 2026 offline at VIT Chennai</p>
          </div>

          <div>
            <Image src={asset("/images/intrino/intrino-logo.png")} alt="Intrino logo" width={112} height={28} className="h-6 w-auto" />
            <p className="mt-3 text-sm text-slate-400">{COMPANY_OVERVIEW.pillars.join(" · ")}</p>
            <p className="mt-1 text-sm text-slate-400">
              {COMPANY_OVERVIEW.locations} ·{" "}
              <a href={COMPANY_OVERVIEW.website} target="_blank" rel="noopener noreferrer" className="text-cyan-200 hover:text-white">
                {COMPANY_OVERVIEW.websiteLabel}
              </a>
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">Jump to</p>
            <ul className="mt-3 flex flex-wrap gap-y-2 text-sm *:basis-1/2">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-slate-400 hover:text-white">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <p>{EVENT_INFO.sponsorLine}</p>
          <p>{COMPANY_OVERVIEW.closingNote}</p>
        </div>
      </div>
      <p aria-hidden="true" className="font-display pointer-events-none -mb-6 text-center text-[16vw] leading-none font-bold tracking-tighter text-white/[0.03] select-none">
        QUANTUM
      </p>
    </footer>
  );
}
