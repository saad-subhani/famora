import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import dynamic from "next/dynamic";
import WhatsAppButton from "@/components/WhatsAppButton";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const Preloader = dynamic(() => import("@/components/Preloader"), { ssr: false });
const InteractiveBackground = dynamic(() => import("@/components/InteractiveBackground"), { ssr: false });
const SmoothScroll = dynamic(() => import("@/components/SmoothScroll"), { ssr: false });

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta-sans", display: "swap" });

const siteUrl = "https://famora-ruby.vercel.app";
const siteDescription =
  "Famora Marketing is an Islamabad-based digital marketing and advertising studio specialising in digital marketing, Google Ads, Meta Ads, content creation and electronic billboards.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Famora Marketing | Digital Marketing, Google Ads & Meta Ads",
  description: siteDescription,
  applicationName: "Famora Marketing",
  keywords: [
    "Famora Marketing",
    "digital marketing",
    "Google Ads",
    "Meta Ads",
    "Facebook ads",
    "Instagram ads",
    "content creation",
    "electronic billboards",
    "outdoor advertising",
    "brand strategy",
    "Islamabad",
  ],
  alternates: { canonical: siteUrl },
  icons: { icon: "/images/famora-marketing.png" },
  openGraph: {
    title: "Famora Marketing | Digital Marketing, Google Ads & Meta Ads",
    description: siteDescription,
    url: siteUrl,
    siteName: "Famora Marketing",
    images: [{ url: "/images/famora-marketing.png", width: 1200, height: 400, alt: "Famora Marketing" }],
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Famora Marketing | Digital Marketing, Google Ads & Meta Ads",
    description: siteDescription,
    images: ["/images/famora-marketing.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Famora Marketing",
    url: siteUrl,
    logo: `${siteUrl}/images/famora-marketing.png`,
    email: "hello@famoramarketing.com",
    telephone: "+923021052228",
    address: {
      "@type": "PostalAddress",
      streetAddress: "House 20, Street 10, F-8/3",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    description: siteDescription,
    areaServed: "Worldwide",
  };

  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable} ${plusJakartaSans.variable}`}>
      <body className="font-general antialiased bg-transparent text-white selection:bg-accent-electric selection:text-white">
        <div className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-accent-electric/30 via-accent-electric to-accent-electric/30 origin-left scale-x-0 z-[99999] transition-transform duration-75 scroll-progress-bar" />
        <InteractiveBackground />
        <Preloader />
        <CustomCursor />
        <SmoothScroll />
        <div className="fixed inset-0 z-[9999] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.015] mix-blend-overlay pointer-events-none" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
