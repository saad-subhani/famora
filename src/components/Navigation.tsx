"use client";

import { useContext, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollToContext } from "@/components/SmoothScroll";

const NAV_LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/#about" },
  { label: "Process", href: "/#process" },
  { label: "FAQs", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#hero");
  const navRef = useRef<HTMLElement>(null);
  const scrollTo = useContext(ScrollToContext);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveLink(href);
    setMenuOpen(false);
    const target = new URL(href, window.location.href);

    if (target.pathname !== window.location.pathname) {
      window.location.assign(`${target.pathname}${target.search}${target.hash}`);
      return;
    }

    if (target.hash) {
      const el = document.getElementById(
        decodeURIComponent(target.hash.slice(1))
      );
      if (el) {
        if (window.location.hash !== target.hash) {
          window.history.pushState(
            null,
            "",
            `${target.pathname}${target.search}${target.hash}`
          );
        }

        scrollTo(el);
      }
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "nav-scrolled" : "bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          {/* Logo */}
          <Link
            href="/#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("/#hero");
            }}
            className="inline-flex w-[150px] items-center sm:w-[185px] lg:w-[205px]"
          >
            <Image
              src="/images/famora-marketing.png"
              alt="Famora Marketing"
              width={1200}
              height={400}
              priority
              sizes="(max-width: 640px) 150px, (max-width: 1024px) 185px, 205px"
              className="h-auto w-full object-contain"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={cn(
                  "nav-link",
                  activeLink === link.href && "active"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("/#contact");
            }}
            className="hero-cta hidden lg:inline-flex"
          >
            <span>Start a Project</span>
            <ArrowRight size={16} className="hero-cta-arrow" />
          </Link>

          {/* Hamburger Menu Button */}
          <button
            className={cn(
              "flex flex-col gap-[6px] lg:hidden z-[100] relative",
              menuOpen && "hamburger-open"
            )}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={cn("mobile-menu", menuOpen && "open")}>
        {NAV_LINKS.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(link.href);
            }}
            className="mobile-menu-link"
            style={{ transitionDelay: menuOpen ? `${i * 0.1}s` : "0s" }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );
}
