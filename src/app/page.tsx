import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CinematicStoryScroll from "@/components/CinematicStoryScroll";
import StatsStrip from "@/components/StatsStrip";
import About from "@/components/About";
import Services from "@/components/Services";
import PortfolioSection from "@/components/PortfolioSection";
import ProfessionalProfile from "@/components/ProfessionalProfile";
import WhyChooseUs from "@/components/WhyChooseUs";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main className="relative min-h-screen bg-black font-general selection:bg-accent-electric selection:text-white">
      <Navbar />
      <Hero />
      <CinematicStoryScroll />
      <StatsStrip />
      <About />
      <Services />
      <ProfessionalProfile />
      <PortfolioSection />
      <WhyChooseUs />
      <FAQ />
      <CTABanner />
      <Footer />
    </main>
  );
}
