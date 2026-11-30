import { COMPANY_SERVICES } from "@/data/company";

export default function CompanyServices() {
  return (
    <section id="services" className="border-t border-slate-200 bg-slate-50 py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#1d4ed8]">
            What We Do · Solutions Built Around Your Environment
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#0f2342]">
            Company Services
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Not around a one-size-fits-all product — end-to-end capabilities across digital twins, immersive XR, IoT, and AI-enabled engineering.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {COMPANY_SERVICES.map((service) => (
            <div
              key={service.number}
              className="flex items-start gap-4 rounded-md border border-slate-200 bg-white p-5"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#0f2342] text-xs font-semibold text-white">
                {service.number}
              </span>
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
