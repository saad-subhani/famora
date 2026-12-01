"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MagneticButton from "./MagneticButton";

type NavLink = {
  title: string;
  href: string;
};

type NavGroup = {
  title: string;
  items: NavLink[];
};

type NavItem = {
  title: string;
  href: string;
  groups?: NavGroup[];
  footer?: NavLink;
};

const navItems: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Services",
    href: "/#services",
    groups: [
      {
        title: "Performance marketing",
        items: [
          { title: "Digital Marketing", href: "/services/digital-marketing" },
          { title: "Google Ads", href: "/services/google-ads" },
          { title: "Meta Ads", href: "/services/meta-ads" },
          { title: "Electronic Billboards", href: "/services/electronic-billboards" },
        ],
      },
      {
        title: "Content & creative",
        items: [
          { title: "Content Creation", href: "/services/content-creation" },
          { title: "Social Media & Content", href: "/services/social-media-content" },
          { title: "Graphic Design", href: "/services/graphic-design" },
          { title: "Brand Identity", href: "/services/brand-identity" },
        ],
      },
      {
        title: "Web & growth",
        items: [
          { title: "Web Design & Development", href: "/services/web-development" },
          { title: "UI/UX & Product Design", href: "/services/ui-ux-design" },
          { title: "SEO", href: "/services/seo" },
          { title: "E-commerce Websites", href: "/services/ecommerce" },
        ],
      },
    ],
    footer: { title: "Explore all services", href: "/#services" },
  },
  {
    title: "Portfolio",
    href: "/portfolio",
    groups: [
      {
        title: "Food & beverage",
        items: [
          { title: "Bruzoo Official", href: "/portfolio/bruzoo-official" },
          { title: "WeDrink", href: "/portfolio/wedrink" },
        ],
      },
      {
        title: "Retail & hospitality",
        items: [
          { title: "Dollar Mall Official", href: "/portfolio/dollar-mall-official" },
          { title: "Sufi Restaurant", href: "/portfolio/sufi-restaurant" },
          { title: "New Khyber Shinwari", href: "/portfolio/new-khyber-shinwari" },
        ],
      },
      {
        title: "Public sector",
        items: [
          { title: "Islamabad Healthcare Regulatory Authority", href: "/portfolio/islamabad-healthcare-regulatory-authority" },
        ],
      },
    ],
    footer: { title: "View all portfolio", href: "/portfolio" },
  },
  {
    title: "About",
    href: "/#about",
    groups: [
      {
        title: "About Famora",
        items: [
          { title: "About Famora", href: "/#about" },
          { title: "Nooh Hamid’s Profile", href: "/#profile" },
          { title: "Our Approach", href: "/#about" },
          { title: "FAQs", href: "/#faq" },
        ],
      },
    ],
    footer: { title: "Start a project", href: "/get-started" },
  },
  {
    title: "Contact",
    href: "/#contact",
  },
];

const panelWidth = {
  Services: "w-[min(88vw,720px)]",
  Portfolio: "w-[min(88vw,600px)]",
  About: "w-[min(88vw,300px)]",
} as const;

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMobileSection(null);
    setHoveredIndex(null);
  }, [pathname]);

  const isItemActive = (item: NavItem) => {
    if (item.title === "Home") return pathname === "/";
    if (item.title === "Services") return pathname.startsWith("/services");
    if (item.title === "Portfolio") return pathname.startsWith("/portfolio");
    return false;
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-[100] border-b transition-all duration-500 ${
        scrolled || pathname !== "/"
          ? "border-white/10 bg-black/70 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl"
          : "border-transparent bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10 xl:px-16">
        <Link href="/" aria-label="Famora Marketing home" className="z-50 flex w-[150px] shrink-0 items-center sm:w-[170px] lg:w-[190px]">
          <Image
            src="/images/famora-marketing.png"
            alt="Famora Marketing"
            width={1200}
            height={400}
            priority
            sizes="(max-width: 640px) 150px, (max-width: 1024px) 170px, 190px"
            className="h-auto w-full object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHoveredIndex(null)}>
          {navItems.map((item, index) => {
            const active = isItemActive(item);
            const open = hoveredIndex === index;
            const hasDropdown = Boolean(item.groups?.length);

            return (
              <div
                key={item.title}
                className="relative"
                onMouseEnter={() => hasDropdown && setHoveredIndex(index)}
              >
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors ${
                    active || (hasDropdown && open) ? "text-white" : "text-white/70 hover:text-white"
                  }`}
                >
                  {item.title}
                  {hasDropdown && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${open ? "rotate-180 text-accent-electric" : active ? "text-accent-electric" : "text-white/45"}`}
                    />
                  )}
                  {active && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-accent-electric" />}
                </Link>

                {hasDropdown && (
                  <AnimatePresence>
                    {open && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: 8, filter: "blur(8px)" }}
                        transition={{ duration: 0.24, ease: "easeOut" }}
                        className={`absolute left-0 top-full mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#050505]/95 shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl ${panelWidth[item.title as keyof typeof panelWidth] ?? "w-[min(88vw,300px)]"}`}
                      >
                        <div className={`grid gap-2 p-3 ${item.title === "About" ? "grid-cols-1" : "grid-cols-3"}`}>
                          {(item.groups ?? []).map((group) => (
                            <div key={group.title} className="p-1">
                              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[.18em] text-white/35">
                                {group.title}
                              </p>
                              <div className="space-y-0.5">
                                {group.items.map((subItem) => {
                                  const subActive = pathname === subItem.href;
                                  return (
                                    <Link
                                      key={subItem.title}
                                      href={subItem.href}
                                      className={`group/link flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[13px] leading-snug transition-colors ${
                                        subActive ? "bg-accent-electric/10 text-accent-electric" : "text-white/70 hover:bg-white/5 hover:text-white"
                                      }`}
                                    >
                                      <span>{subItem.title}</span>
                                      <ArrowRight
                                        size={13}
                                        className={`shrink-0 transition-all duration-250 ${
                                          subActive
                                            ? "translate-x-0 text-accent-electric opacity-100"
                                            : "-translate-x-1 text-white/0 opacity-0 group-hover/link:translate-x-0 group-hover/link:text-accent-electric group-hover/link:opacity-100"
                                        }`}
                                      />
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>

                        {item.footer && (
                          <div className="flex items-center justify-between gap-4 border-t border-white/5 bg-white/[.03] px-5 py-3">
                            <span className="text-[10px] font-semibold uppercase tracking-[.18em] text-white/30">
                              Famora Marketing
                            </span>
                            <Link
                              href={item.footer.href}
                              className="group/footer inline-flex items-center gap-1.5 text-[11px] font-medium text-white/60 transition-colors hover:text-accent-electric"
                            >
                              {item.footer.title}
                              <ArrowRight size={12} className="transition-transform group-hover/footer:translate-x-0.5" />
                            </Link>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <MagneticButton>
            <Link
              href="/get-started"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white/20 p-[0.6px] transition-all hover:scale-[1.02] hover:bg-accent-electric/50 active:scale-95"
            >
              <div className="absolute left-1/2 top-0 h-[2px] w-[60%] -translate-x-1/2 bg-white opacity-60 blur-[3px] transition-opacity group-hover:opacity-100" />
              <div className="relative flex h-full w-full items-center justify-center rounded-full bg-black px-[24px] py-[10px] transition-colors group-hover:bg-[#0A0A0A]">
                <span className="text-[13px] font-medium text-white">Start a Project</span>
              </div>
            </Link>
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          className="relative z-[110] rounded-full border border-white/10 bg-white/5 p-2.5 text-white lg:hidden"
          onClick={() => setMobileMenuOpen((current) => !current)}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex h-screen flex-col overflow-y-auto bg-[#050505] px-5 pb-32 pt-28 sm:px-6 lg:hidden"
          >
            <div className="mx-auto w-full max-w-lg">
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-5">
                <p className="text-[10px] font-semibold uppercase tracking-[.24em] text-accent-electric">Menu</p>
                <p className="text-[10px] font-medium uppercase tracking-[.18em] text-white/30">Famora Marketing</p>
              </div>

              <div className="flex flex-col">
                {navItems.map((item, index) => {
                  const expanded = openMobileSection === item.title;
                  const hasDropdown = Boolean(item.groups?.length);
                  const active = isItemActive(item);
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12 + index * 0.06 }}
                      className="border-b border-white/10"
                    >
                      <div className="flex items-center justify-between gap-4 py-4">
                        <Link
                          href={item.href}
                          className={`text-2xl font-medium transition-colors hover:text-accent-electric ${active ? "text-accent-electric" : "text-white"}`}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.title}
                        </Link>
                        {hasDropdown && (
                          <button
                            type="button"
                            aria-label={`${expanded ? "Close" : "Open"} ${item.title} menu`}
                            aria-expanded={expanded}
                            onClick={() => setOpenMobileSection((current) => current === item.title ? null : item.title)}
                            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                              expanded
                                ? "border-accent-electric/40 bg-accent-electric/10 text-accent-electric"
                                : "border-white/10 bg-white/5 text-white/50"
                            }`}
                          >
                            <ChevronDown size={17} className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
                          </button>
                        )}
                      </div>

                      {hasDropdown && (
                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-5 pb-6">
                                {(item.groups ?? []).map((group) => (
                                  <div key={group.title}>
                                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-white/35">
                                      {group.title}
                                    </p>
                                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                                      {group.items.map((subItem) => {
                                        const subActive = pathname === subItem.href;
                                        return (
                                          <Link
                                            key={subItem.title}
                                            href={subItem.href}
                                            className={`flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-[15px] transition-colors ${
                                              subActive ? "bg-accent-electric/10 text-accent-electric" : "text-white/60 hover:bg-white/5 hover:text-white"
                                            }`}
                                            onClick={() => setMobileMenuOpen(false)}
                                          >
                                            <span>{subItem.title}</span>
                                            <ArrowRight size={13} className="shrink-0 text-white/25" />
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32 }}
                className="mt-8"
              >
                <Link
                  href="/get-started"
                  className="block w-full rounded-full bg-white py-4 text-center text-lg font-semibold text-black shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-transform active:scale-95"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Start a Project
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
