import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/common/SectionHeading";

/** Registration has closed: the form is replaced by a notice. Kept at #register so every "Register" link lands here. */
export default function RegistrationSection() {
  return (
    <section id="register" className="relative scroll-mt-20 py-24 sm:py-32">
      <div aria-hidden="true" className="absolute top-40 right-0 -z-10 h-96 w-2/3 rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="container-x flex flex-col gap-12 lg:flex-row lg:items-center xl:gap-16">
        <div className="lg:w-[34%] lg:shrink-0 xl:w-[30%]">
          <SectionHeading
            eyebrow="Registration"
            title={
              <>
                Registrations are <span className="text-gradient">closed.</span>
              </>
            }
            description="Thank you to every team that registered for Quantum-Learn-A-Thon."
          />
        </div>

        <Reveal variant="scale" delay={100} className="min-w-0 flex-1">
          <div className="flex flex-col items-start gap-5 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10">
            <p className="min-w-0 text-lg text-slate-300">
              The team registration form is no longer open. For any queries, please contact the coordinators.
            </p>
            <a
              href="/#contact"
              className="inline-flex shrink-0 items-center justify-center rounded-full border border-cyan-300/40 bg-cyan-300/10 px-6 py-3 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300/20"
            >
              Contact the coordinators
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
