import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Code2,
  Compass,
  Megaphone,
  Palette,
  Search,
  Share2,
  ShoppingBag,
} from "lucide-react";

export type Service = {
  slug: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  deliverables: string[];
  goodFit: string;
  outcomes: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "brand-strategy",
    number: "01",
    title: "Brand strategy & identity",
    category: "Brand",
    shortDescription: "Positioning, naming, visual identity, and brand systems built to make your business unmistakable.",
    description:
      "Build a clear foundation for how your business shows up. We connect audience insight, positioning, voice, and visual identity into a brand system your team can use with confidence.",
    image: "/images/services/brand-identity.webp",
    imageAlt: "Designers shape a brand identity with blue visual references and packaging concepts.",
    icon: Compass,
    deliverables: ["Brand discovery and positioning", "Naming and messaging direction", "Logo and visual identity system", "Brand guidelines and launch assets"],
    goodFit: "Teams preparing for a launch, repositioning, or a more consistent brand presence.",
    outcomes: ["A sharper point of difference", "A consistent visual and verbal system", "Clear guidance for future campaigns and products"],
  },
  {
    slug: "ui-ux-design",
    number: "02",
    title: "UI/UX & product design",
    category: "Design",
    shortDescription: "Research-led digital experiences, from clear user journeys to polished, accessible interfaces.",
    description:
      "Make complex digital experiences feel simple. We use research, journey mapping, prototyping, and careful interface design to help people reach their goals with less friction.",
    image: "/images/faq-design-process.webp",
    imageAlt: "A product designer reviews a blue website prototype and wireframes with a teammate.",
    icon: Palette,
    deliverables: ["User and competitor research", "Information architecture and user flows", "Wireframes and interactive prototypes", "Responsive UI and design systems"],
    goodFit: "Product teams improving an existing experience or bringing a new digital product to market.",
    outcomes: ["A clearer product experience", "Fewer barriers in key user journeys", "Reusable design patterns for your team"],
  },
  {
    slug: "web-development",
    number: "03",
    title: "Web design & development",
    category: "Digital",
    shortDescription: "Fast, responsive websites and digital products designed around your customers and goals.",
    description:
      "Turn your digital presence into a useful business tool. We design and build responsive websites that load quickly, communicate clearly, and give your team room to grow.",
    image: "/images/services/web-development.webp",
    imageAlt: "A designer and developer review a modern blue website across desktop and laptop screens.",
    icon: Code2,
    deliverables: ["Website strategy and page planning", "Custom web design and responsive build", "Content management setup", "Performance, accessibility, and launch support"],
    goodFit: "Businesses that need a new website, a thoughtful redesign, or a stronger digital foundation.",
    outcomes: ["A clear path from first visit to action", "A responsive site that works across devices", "A platform your team can maintain"],
  },
  {
    slug: "seo",
    number: "04",
    title: "Search engine optimization",
    category: "Growth",
    shortDescription: "Technical SEO, useful content, and search strategy that help the right people find you.",
    description:
      "Improve how your business appears in search by fixing technical barriers and building content around what your audience needs. We focus on sustainable visibility and clear measurement.",
    image: "/images/services/growth-marketing.webp",
    imageAlt: "A marketing strategist studies blue analytics charts on a large screen.",
    icon: Search,
    deliverables: ["Technical and on-page SEO review", "Keyword and intent research", "Content and internal-link recommendations", "Search performance reporting"],
    goodFit: "Businesses that want more qualified organic traffic and a stronger search foundation.",
    outcomes: ["Better technical discoverability", "Content aligned with real search intent", "A measurable plan for organic growth"],
  },
  {
    slug: "digital-marketing",
    number: "05",
    title: "Digital marketing & paid media",
    category: "Growth",
    shortDescription: "Focused campaigns across search and social, planned around measurable business outcomes.",
    description:
      "Reach the right audience with campaigns that connect strong creative to clear objectives. We plan, launch, and improve paid media with transparent reporting along the way.",
    image: "/images/services/growth-marketing.webp",
    imageAlt: "A marketing strategist studies blue analytics charts on a large screen.",
    icon: Megaphone,
    deliverables: ["Campaign and channel planning", "Paid search and social campaign setup", "Creative testing and iteration", "Budget and performance reporting"],
    goodFit: "Teams that need a focused campaign plan or help improving their current paid media.",
    outcomes: ["A clearer link between spend and goals", "Campaign creative built for the audience", "Regular insight to guide the next move"],
  },
  {
    slug: "social-media-content",
    number: "06",
    title: "Social media & content",
    category: "Content",
    shortDescription: "A clear content strategy, distinctive creative, and a consistent voice across your channels.",
    description:
      "Build a recognizable presence with useful, well-crafted content. We help define your channel strategy, content themes, and visual direction so every post has a purpose.",
    image: "/images/services/content-creation.webp",
    imageAlt: "A content creator films a blue-toned product campaign in a studio.",
    icon: Share2,
    deliverables: ["Channel and audience strategy", "Content pillars and editorial planning", "Campaign concepts and creative assets", "Publishing guidance and reporting"],
    goodFit: "Businesses that want a more consistent voice and content their audience wants to engage with.",
    outcomes: ["A repeatable content direction", "Creative that feels connected to your brand", "A more useful rhythm across channels"],
  },
  {
    slug: "ecommerce",
    number: "07",
    title: "E-commerce experiences",
    category: "Digital",
    shortDescription: "Thoughtful online stores that make discovery, checkout, and repeat visits feel effortless.",
    description:
      "Give customers a smoother way to discover and buy. We bring store strategy, product presentation, and checkout usability together in a shopping experience that supports your business.",
    image: "/images/services/web-development.webp",
    imageAlt: "A team reviews an online shopping experience on a bright blue digital interface.",
    icon: ShoppingBag,
    deliverables: ["Store structure and product discovery", "Product and category page design", "Responsive storefront development", "Checkout and conversion improvements"],
    goodFit: "Retail and product businesses launching or improving their online store.",
    outcomes: ["A clearer shopping journey", "A storefront designed for mobile and desktop", "A flexible base for new products and campaigns"],
  },
  {
    slug: "analytics-optimization",
    number: "08",
    title: "Analytics & optimization",
    category: "Growth",
    shortDescription: "Useful measurement and ongoing improvements that turn better insight into better results.",
    description:
      "Understand what is working and where to focus next. We set up practical measurement, make the important signals easier to read, and use those insights to prioritize improvements.",
    image: "/images/services/growth-marketing.webp",
    imageAlt: "A strategist reviews blue performance dashboards to identify opportunities for improvement.",
    icon: BarChart3,
    deliverables: ["Measurement and event planning", "Analytics setup and dashboarding", "Conversion journey review", "Prioritized optimization roadmap"],
    goodFit: "Teams with digital activity in place that need clearer insight and a practical improvement plan.",
    outcomes: ["More reliable decision-making signals", "Clearer visibility into key journeys", "A prioritized list of next improvements"],
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}
