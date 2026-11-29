import AboutSection from "@/components/AboutSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Feature08 from "@/components/ui/feature-08";
import HeroSection2 from "@/components/HeroSection2";
import MarqueeSection from "@/components/MarqueeSection";
import ProcessSection from "@/components/ProcessSection";
import SiteFrame from "@/components/SiteFrame";
import WhoWeHelpSection from "@/components/WhoWeHelpSection";

export default function Home() {
  return (
    <SiteFrame>
      <HeroSection2 />
      <Feature08 />
      <MarqueeSection />
      <AboutSection />
      <ProcessSection />
      <WhoWeHelpSection />
      <FAQSection />
      <ContactSection />
    </SiteFrame>
  );
}
