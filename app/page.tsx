import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ContactSection from "@/components/common/ContactSection";
import Hero from "@/components/hero/Hero";
import EventDetails from "@/components/event/EventDetails";
import EventSchedule from "@/components/event/EventSchedule";
import PrizePool from "@/components/event/PrizePool";
import Leaderboard from "@/components/event/Leaderboard";
import FAQ from "@/components/event/FAQ";
import Tracks from "@/components/tracks/Tracks";
import RegistrationSection from "@/components/registration/RegistrationSection";
import CompanyDetails from "@/components/company/CompanyDetails";
import ScrollProgress from "@/components/motion/ScrollProgress";
import SpotlightTracker from "@/components/motion/SpotlightTracker";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <ScrollProgress />
      <SpotlightTracker />
      <Navbar />

      <main className="flex-1">
        {/* What it is → what to build → when → why → how to join */}
        <Hero />
        <EventDetails />
        <Tracks />
        <EventSchedule />
        <PrizePool />

        <RegistrationSection />

        <Leaderboard />
        <CompanyDetails />
        <FAQ />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
