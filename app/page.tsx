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
import BeforeRegistration from "@/components/registration/BeforeRegistration";
import TeamRegistrationForm from "@/components/registration/TeamRegistrationForm";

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

        {/* 5. Registration (from Aryan's branch) */}
        <section
          id="register"
          className="scroll-mt-20 border-t border-slate-200 bg-slate-50"
        >
          <div className="registration-page">
            <BeforeRegistration />
            <div className="section-divider" />
            <TeamRegistrationForm />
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
