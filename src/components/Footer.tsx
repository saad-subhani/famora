import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Our work", href: "/#portfolio" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-transparent border-t border-white/10 pt-20 pb-8 font-general">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 gap-12 mb-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" aria-label="Famora Marketing home" className="mb-6 block w-[190px]">
              <Image
                src="/images/famora-marketing.png"
                alt="Famora Marketing"
                width={1200}
                height={400}
                sizes="190px"
                className="h-auto w-full object-contain"
              />
            </Link>
            <p className="max-w-[270px] text-sm leading-relaxed text-white/50">
              We create thoughtful brands, digital experiences, and creative work to help ambitious businesses grow.
            </p>
          </div>

          <div>
            <h4 className="mb-5 font-medium text-white">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/50 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-medium text-white">Services</h4>
            <ul className="space-y-3">
              {[
                { label: "Graphic design", href: "/services/graphic-design" },
                { label: "Brand identity", href: "/services/brand-identity" },
                { label: "Web development", href: "/services/web-development" },
                { label: "Digital marketing", href: "/services/digital-marketing" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/50 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-medium text-white">Say hello</h4>
            <a
              href="tel:+923021052228"
              className="mb-3 block text-sm text-white/60 transition-colors hover:text-white"
            >
              +92 302 1052228
            </a>
            <a
              href="mailto:hello@famoramarketing.com"
              className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
            >
              hello@famoramarketing.com
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <address className="mt-5 text-sm not-italic leading-relaxed text-white/40">
              House 20, Street 10,<br />
              F-8/3, Islamabad, Pakistan
            </address>
          </div>
        </div>

        <div className="border-t border-white/10 pt-7 text-center text-xs text-white/40 md:text-left">
          © {new Date().getFullYear()} Famora Marketing. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
