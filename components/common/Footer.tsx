import Image from "next/image";
import { COMPANY_OVERVIEW } from "@/data/company";
import { EVENT_INFO } from "@/data/event";
import { withBasePath } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0f2342] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={withBasePath("/images/trc-logo.png")}
                alt="Tech Research Club (TRC) logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-md object-cover"
              />
              <div>
                <h2 className="text-base font-semibold text-white">
                  {EVENT_INFO.title}
                </h2>
                <p className="text-xs text-slate-300">{EVENT_INFO.subtitle}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-300">
              {EVENT_INFO.sponsorLine}
            </p>
          </div>

          <div>
            <Image
              src={withBasePath("/images/intrino/intrino-logo.png")}
              alt="Intrino logo"
              width={112}
              height={28}
              className="h-6 w-auto"
            />
            <h2 className="mt-2.5 text-base font-semibold text-white">
              About {COMPANY_OVERVIEW.name}
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              {COMPANY_OVERVIEW.pillars.join(" · ")}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              {COMPANY_OVERVIEW.locations} ·{" "}
              <a
                href={COMPANY_OVERVIEW.website}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
              >
                {COMPANY_OVERVIEW.websiteLabel}
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-white">Quick Links</h2>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
              <li>
                <a href="#event-details" className="hover:text-white">
                  Event Details
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-white">
                  Event Schedule
                </a>
              </li>
              <li>
                <a href="#register" className="hover:text-white">
                  Registration
                </a>
              </li>
              <li>
                <a href="#about-intrino" className="hover:text-white">
                  About Intrino
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Point of Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-700 pt-6 text-xs text-slate-400 sm:flex sm:items-center sm:justify-between">
          <p>{EVENT_INFO.title} · Sponsored by Intrino</p>
          <p className="mt-2 sm:mt-0">{COMPANY_OVERVIEW.closingNote}</p>
        </div>
      </div>
    </footer>
  );
}
