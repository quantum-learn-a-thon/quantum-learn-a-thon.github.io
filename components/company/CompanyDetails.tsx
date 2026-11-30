import Image from "next/image";
import { withBasePath } from "@/lib/utils";
import {
  CLIENTS_AND_COMMUNITIES,
  COMPANY_APPROACH,
  COMPANY_OVERVIEW,
  COMPANY_VISUALS,
  FOCUS_AREAS,
  INDUSTRIES_SERVED,
  SMART_LAB_DOMAINS,
  SMART_LAB_STEPS,
  SOFTWARE_STACK,
  TEAM_ALUMNI,
  TRAINING_STEPS,
} from "@/data/company";

export default function CompanyDetails() {
  return (
    <section
      id="about-intrino"
      className="border-t border-slate-200 bg-white py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Company Introduction Header */}
        <div className="border-b border-slate-200 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="inline-flex items-center rounded bg-[#0f2342] px-3 py-2">
                <Image
                  src={withBasePath("/images/intrino/intrino-logo.png")}
                  alt="Intrino logo"
                  width={96}
                  height={24}
                  className="h-5 w-auto"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#1d4ed8]">
                  Company Profile · {COMPANY_OVERVIEW.locations}
                </p>
                <h2 className="mt-0.5 text-2xl font-bold text-[#0f2342] sm:text-3xl">
                  About {COMPANY_OVERVIEW.name}
                </h2>
              </div>
            </div>
            <a
              href={COMPANY_OVERVIEW.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#1d4ed8] underline hover:text-[#0f2342]"
            >
              {COMPANY_OVERVIEW.websiteLabel}
            </a>
          </div>

          <p className="mt-4 text-lg font-semibold text-slate-900">
            {COMPANY_OVERVIEW.tagline}
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">
            {COMPANY_OVERVIEW.pillars.join(" · ")}
          </p>

          {/* Verified Profile Highlights */}
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6 lg:grid-cols-4">
            {COMPANY_OVERVIEW.highlights.map((item) => (
              <div key={item.value} className="border-l-2 border-[#1d4ed8] pl-3">
                <dt className="text-xl font-bold text-[#0f2342]">{item.value}</dt>
                <dd className="mt-0.5 text-xs text-slate-600">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* About + Vision & Mission */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h3 className="text-lg font-semibold text-[#0f2342]">
              {COMPANY_OVERVIEW.headline}
            </h3>
            {COMPANY_OVERVIEW.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-relaxed text-slate-600 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-md border border-slate-200 bg-[#0f2342] p-5 text-white">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Our Vision
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-100">
                {COMPANY_OVERVIEW.vision}
              </p>
            </div>

            <div className="rounded-md border border-slate-200 bg-slate-50 p-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
                Our Mission
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {COMPANY_OVERVIEW.mission}
              </p>
            </div>
          </div>
        </div>

        {/* What We Focus On */}
        <div className="mt-12 border-t border-slate-200 pt-10">
          <h3 className="text-lg font-semibold text-[#0f2342]">What We Focus On</h3>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {FOCUS_AREAS.map((area) => (
              <div
                key={area.title}
                className="border-t-2 border-[#0f2342] bg-slate-50 p-5"
              >
                <h4 className="text-base font-semibold text-slate-900">
                  {area.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Original Company Visuals from Profile */}
        <div className="mt-12 border-t border-slate-200 pt-10">
          <h3 className="text-lg font-semibold text-[#0f2342]">
            Experiences Built & On The Ground
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Selected deployments, VR training simulations, workshops, and industry showcases from Intrino.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_VISUALS.map((visual) => (
              <figure
                key={visual.src}
                className="overflow-hidden rounded-md border border-slate-200 bg-white"
              >
                <div className="relative aspect-16/10 w-full bg-slate-100">
                  <Image
                    src={withBasePath(visual.src)}
                    alt={visual.caption}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <figcaption className="p-3">
                  <span className="block text-[11px] font-medium uppercase tracking-wide text-[#1d4ed8]">
                    {visual.category}
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-slate-800">
                    {visual.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Training, MetaLearning & Smart Labs */}
        <div className="mt-12 grid gap-8 border-t border-slate-200 pt-10 lg:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-[#0f2342]">
              From Training to Experiential Learning
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Safe, risk-free environments and realistic simulations for training and assessment.
            </p>
            <ol className="mt-4 space-y-2.5">
              {TRAINING_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex items-start gap-3 border-b border-slate-100 pb-2.5 text-sm last:border-none"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#0f2342] text-xs font-semibold text-white">
                    {item.step}
                  </span>
                  <div>
                    <span className="font-semibold text-slate-900">
                      {item.title}:{" "}
                    </span>
                    <span className="text-slate-600">{item.detail}</span>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-xs font-medium text-[#1d4ed8]">
              METALEARNING · Developed for you · Accessible learning through a custom LMS · Assess, improve, succeed
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#0f2342]">
              Smart Labs & Educational Technology
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              We help institutions plan, equip and run technology-enabled laboratories, from first consultation to long-term support.
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {SMART_LAB_DOMAINS.map((domain) => (
                <span
                  key={domain}
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {domain}
                </span>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SMART_LAB_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded border border-slate-200 bg-slate-50 p-3"
                >
                  <p className="text-xs font-bold text-[#1d4ed8]">
                    {item.step}. {item.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Industries Served */}
        <div className="mt-12 border-t border-slate-200 pt-10">
          <h3 className="text-lg font-semibold text-[#0f2342]">
            Industries We Serve
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES_SERVED.map((industry) => (
              <div
                key={industry.name}
                className="border-l-2 border-slate-300 pl-3"
              >
                <h4 className="text-sm font-semibold text-slate-900">
                  {industry.name}
                </h4>
                <p className="mt-0.5 text-xs text-slate-600">
                  {industry.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Clients, Team Alumni, Software Stack & Approach */}
        <div className="mt-12 grid gap-8 border-t border-slate-200 pt-10 md:grid-cols-2">
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-semibold text-[#0f2342]">
                Our Clients & Communities
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {CLIENTS_AND_COMMUNITIES.map((client) => (
                  <span
                    key={client}
                    className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800"
                  >
                    {client}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-[#0f2342]">
                Our Team
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Experienced professionals in immersive tech development, 3D product animation, hyper-realistic video and training modules, with alumni from:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TEAM_ALUMNI.map((institution) => (
                  <span
                    key={institution}
                    className="rounded border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {institution}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-base font-semibold text-[#0f2342]">
                Software Stack
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Industry-standard engines and tools across XR, 3D and simulation:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SOFTWARE_STACK.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-800"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-[#0f2342]">
                Our Approach · Problem First, Technology Second
              </h3>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {COMPANY_APPROACH.map((stage, idx) => (
                  <div key={stage} className="flex items-center gap-2">
                    <span className="rounded bg-[#0f2342] px-3 py-1.5 text-xs font-medium text-white">
                      {stage}
                    </span>
                    {idx < COMPANY_APPROACH.length - 1 && (
                      <span aria-hidden="true" className="text-slate-400">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
