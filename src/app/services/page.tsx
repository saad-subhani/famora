import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ContactCTASection from "@/components/ContactCTASection";
import Feature08 from "@/components/ui/feature-08";
import SiteFrame from "@/components/SiteFrame";

export const metadata: Metadata = {
  title: "Services | Famora Marketing",
  description:
    "Explore brand strategy, design, web development, SEO, marketing, content, e-commerce, and analytics services from Famora Marketing.",
};

export default function ServicesPage() {
  return (
    <SiteFrame>
      <section className="relative overflow-hidden px-6 pb-10 pt-36 sm:pb-14 lg:px-8">
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-accent/12 blur-[140px]" />
        <div className="relative mx-auto max-w-7xl" data-reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent">Services</p>
          <h1 className="max-w-4xl text-5xl font-bold leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
            One creative partner for your whole digital journey.
          </h1>
          <div className="mt-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <p className="max-w-2xl text-base leading-8 text-text/60 sm:text-lg">
              Find the right mix of strategy, creative, technology, and growth support for what you are building.
            </p>
            <Link href="/#contact" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-200 transition-colors hover:text-white">
              Tell us what you need <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Feature08 />
      <ContactCTASection />
    </SiteFrame>
  );
}
