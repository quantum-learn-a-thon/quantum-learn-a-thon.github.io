"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { withBasePath } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Event", href: "#event-details" },
  { label: "Schedule", href: "#schedule" },
  { label: "Prizes", href: "#prizes" },
  { label: "Register", href: "#register" },
  { label: "About Intrino", href: "#about-intrino" },
  { label: "Services", href: "#services" },
  { label: "Leaderboard", href: "#leaderboard" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-3 text-slate-900 no-underline"
        >
          <Image
            src={withBasePath("/images/trc-logo.png")}
            alt="Tech Research Club (TRC) logo"
            width={40}
            height={40}
            className="h-10 w-10 rounded-md object-cover"
            priority
          />
          <div className="leading-tight">
            <span className="block text-sm font-semibold text-[#0f2342]">
              Quantum-Learn-A-Thon
            </span>
            <span className="block text-xs text-slate-500">
              Organized by Tech Research Club (TRC)
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 hover:text-[#1d4ed8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded border border-slate-300 p-1.5 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#1d4ed8]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
