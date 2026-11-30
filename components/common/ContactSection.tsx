import { Mail, Phone, User } from "lucide-react";
import { POINT_OF_CONTACT } from "@/data/event";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-slate-200 bg-slate-50 py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-[#0f2342]">Point of Contact</h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            For questions regarding the event schedule, participation, or logistics, reach out to the coordinators below.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {POINT_OF_CONTACT.map((person) => (
            <div
              key={person.name}
              className="rounded-md border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-[#0f2342]">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {person.name}
                  </h3>
                  <p className="text-sm text-slate-500">{person.role}</p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-600">
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>{person.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>{person.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
