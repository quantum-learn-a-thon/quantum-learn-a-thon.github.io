import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ContactSection from "@/components/common/ContactSection";
import EventDetails from "@/components/event/EventDetails";
import EventSchedule from "@/components/event/EventSchedule";
import PrizePool from "@/components/event/PrizePool";
import Leaderboard from "@/components/event/Leaderboard";
import FAQ from "@/components/event/FAQ";
import CompanyDetails from "@/components/company/CompanyDetails";
import CompanyServices from "@/components/company/CompanyServices";
import TechnologySection from "@/components/company/TechnologySection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* 1 & 2. Event Introduction and Event Details */}
        <EventDetails />

        {/* 3. Event Schedule / Roadmap */}
        <EventSchedule />

        {/* 4. Prize Pool */}
        <PrizePool />

        {/* 5. Registration Section Placeholder — replace with teammate's Registration component */}
        <section
          id="register"
          className="border-t border-slate-200 bg-slate-50 py-14"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center">
              <h2 className="text-2xl font-bold text-[#0f2342]">
                Team Registration
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
                Team registration link, instructions, and the registration form
                will appear here once integrated.
              </p>
            </div>
          </div>
        </section>

        {/* 6. About Intrino */}
        <CompanyDetails />

        {/* 7. Company Services */}
        <CompanyServices />

        {/* 8. Technology Ecosystem */}
        <TechnologySection />

        {/* 9. Leaderboard / Shortlisted Teams */}
        <Leaderboard />

        {/* 10. FAQs */}
        <FAQ />

        {/* 11. Point of Contact */}
        <ContactSection />
      </main>

      {/* 12. Footer */}
      <Footer />
    </div>
  );
}
