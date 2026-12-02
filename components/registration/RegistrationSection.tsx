import BeforeRegistration from "@/components/registration/BeforeRegistration";
import TeamRegistrationForm from "@/components/registration/TeamRegistrationForm";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

/** Steps on the left (sticky on desktop), the form on the right. */
export default function RegistrationSection() {
  return (
    <section id="register" className="relative scroll-mt-20 py-24 sm:py-32">
      <div aria-hidden="true" className="absolute top-40 right-0 -z-10 h-96 w-2/3 rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="container-x flex flex-col gap-12 lg:flex-row lg:items-start xl:gap-16">
        <aside className="flex flex-col gap-10 lg:sticky lg:top-24 lg:w-[34%] lg:shrink-0 xl:w-[30%]">
          <SectionHeading
            eyebrow="Registration"
            title={
              <>
                Ready? <span className="text-gradient">Register your team.</span>
              </>
            }
            description="Three quick steps before you fill the form."
          />
          <Reveal delay={100}>
            <dl className="flex flex-wrap gap-2">
              {[
                ["Closes", "11 Dec 2026"],
                ["Fee", "₹100 per person"],
                ["Team", "3–4, same college"],
                ["Open to", "Any college, any year"],
              ].map(([k, v]) => (
                <div key={k} className="flex grow basis-[calc(50%-0.25rem)] flex-col rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <dt className="text-[10px] tracking-[0.18em] text-slate-500 uppercase">{k}</dt>
                  <dd className="text-sm font-medium text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={150}>
            <BeforeRegistration />
          </Reveal>
        </aside>

        <Reveal variant="scale" delay={100} className="min-w-0 flex-1">
          <TeamRegistrationForm />
        </Reveal>
      </div>
    </section>
  );
}
