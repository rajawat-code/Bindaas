import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { TrustBadges } from "@/components/home/TrustBadges";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { BuddySection } from "@/components/home/BuddySection";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* SECTION A — STICKY NAVBAR */}
      <Navbar />

      <main className="flex-1">
        {/* SECTION B & C — HERO SECTION & FLOATING SEARCH BAR */}
        <Hero />

        {/* SECTION D — TRUST HIGHLIGHTS */}
        <TrustBadges />

        {/* SECTION E — EXPLORE EXPERIENCES */}
        <ExperienceSection />

        {/* SECTION F — MEET YOUR NEXT BUDDY */}
        <BuddySection />
      </main>

      {/* SECTION G — FOOTER */}
      <Footer />
    </div>
  );
}

