"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Roadmap", href: "#schedule" },
  { label: "Prizes", href: "#prizes" },
  { label: "Sponsor", href: "#about-intrino" },
  { label: "Leaderboard", href: "#leaderboard" },
  { label: "FAQ", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the nav link for the section currently in the middle of the screen.
    const sections = [...NAV_LINKS.map((l) => l.href), "#register"]
      .map((h) => document.querySelector<HTMLElement>(h))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen ? "border-b border-white/10 bg-[#05060f]/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="edge-x flex items-center justify-between gap-4 py-3">
        <a href="#top" className="min-w-0 leading-tight">
          <span className="font-display block text-[15px] font-semibold text-white">Quantum-Learn-A-Thon</span>
          <span className="block font-mono text-[10px] leading-snug tracking-[0.08em] text-slate-400 uppercase sm:tracking-[0.14em]">
            <span className="text-cyan-200">Intrino</span> <span className="text-violet-300">×</span> SCOPE{" "}
            <span className="text-violet-300">×</span> TRC <span className="text-violet-300">×</span> VIT Chennai
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 xl:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                  isActive ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#register"
            className={`hidden rounded-full px-4 py-2 text-sm font-semibold transition-all sm:inline-flex ${
              active === "#register"
                ? "bg-cyan-300 text-slate-950"
                : "bg-white text-slate-950 hover:shadow-[0_0_24px_rgba(34,211,238,0.6)]"
            }`}
          >
            Register
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className={`grid transition-[grid-template-rows] duration-300 xl:hidden ${mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <nav aria-label="Mobile navigation" className="overflow-hidden">
          <ul className="flex flex-col gap-1 px-4 pb-4">
            {[...NAV_LINKS, { label: "Register", href: "#register" }].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-3 py-2.5 text-sm ${
                    active === link.href ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
