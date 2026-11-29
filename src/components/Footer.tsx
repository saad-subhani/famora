"use client";

import { useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Twitter, Instagram, ArrowRight } from "lucide-react";
import gsap from "gsap";

const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Our process", href: "/#process" },
      { label: "FAQs", href: "/#faq" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Brand Strategy", href: "/services/brand-strategy" },
      { label: "Product Design", href: "/services/ui-ux-design" },
      { label: "Web Development", href: "/services/web-development" },
      { label: "SEO", href: "/services/seo" },
    ],
  },
  {
    title: "More Services",
    links: [
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "Social Media & Content", href: "/services/social-media-content" },
      { label: "E-commerce", href: "/services/ecommerce" },
      { label: "Analytics", href: "/services/analytics-optimization" },
      { label: "All Services", href: "/services" },
    ],
  },
  {
    title: "Our Base",
    links: [
      { label: "Based in Pakistan", href: "/#about" },
      { label: "Working worldwide", href: "/#contact" },
    ],
  },
];

const SOCIAL_ICONS = [
  { icon: Github, label: "GitHub" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Twitter, label: "Twitter" },
  { icon: Instagram, label: "Instagram" },
];

function MagneticIcon({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ size?: number }>;
  label: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(ref.current, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: "power2.out",
      });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  }, []);

  return (
    <a
      ref={ref}
      href="#"
      className="magnetic-icon"
      aria-label={label}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Icon size={20} />
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#050505]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="mb-12 flex flex-col items-start justify-between gap-5 border-b border-white/5 pb-10 sm:flex-row sm:items-center">
          <Link href="/#hero" className="inline-flex w-[180px] items-center sm:w-[220px]">
            <Image
              src="/images/famora-marketing.png"
              alt="Famora Marketing"
              width={1200}
              height={400}
              sizes="(max-width: 640px) 180px, 220px"
              className="h-auto w-full object-contain"
            />
          </Link>
          <p className="text-sm uppercase tracking-[0.2em] text-text/50">
            Based in Pakistan <span className="px-2 text-accent">·</span> Working worldwide
          </p>
        </div>

        {/* Top: columns + newsletter */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4
                className="mb-4 text-sm font-bold uppercase tracking-widest text-text"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {col.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4
              className="mb-4 text-sm font-bold uppercase tracking-widest text-text"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Newsletter
            </h4>
            <p className="mb-4 text-sm text-text/50">
              Stay updated with our latest projects and insights.
            </p>
            <form
              className="flex gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="newsletter-input"
                aria-label="Email address"
              />
              <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-white/5" />

        {/* Bottom: social + copyright */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex gap-4">
            {SOCIAL_ICONS.map((s) => (
              <MagneticIcon key={s.label} icon={s.icon} label={s.label} />
            ))}
          </div>

          <p
            className="text-sm text-text/30"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            &copy; {new Date().getFullYear()} Famora Marketing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
