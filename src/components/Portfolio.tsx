"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Smartphone, Layout, Paintbrush, Megaphone, Palette } from "lucide-react";
import Link from "next/link";

const categories = ["All", "Websites", "Branding", "Graphic Design", "Social Media", "Digital Marketing"];

const projects = [
  {
    id: 1,
    title: "A Distinctive Brand Identity",
    category: "Branding",
    summary: "A cohesive visual system with a logo, palette, typography, and reusable brand assets.",
    metric: "Brand identity",
    metricLabel: "Strategy + design",
    href: "/services/brand-identity",
    imageGrad: "from-blue-600/40 to-indigo-900/60",
    icon: Palette
  },
  {
    id: 2,
    title: "A Better Web Presence",
    category: "Websites",
    summary: "A responsive business website planned around clear page flows and useful content.",
    metric: "Web design",
    metricLabel: "Design + development",
    href: "/services/web-development",
    imageGrad: "from-purple-600/40 to-pink-900/60",
    icon: Globe
  },
  {
    id: 3,
    title: "Campaign Graphics",
    category: "Graphic Design",
    summary: "A set of campaign-ready graphics and visual assets for digital channels.",
    metric: "Graphic design",
    metricLabel: "Campaign creative",
    href: "/services/graphic-design",
    imageGrad: "from-emerald-600/40 to-green-900/60",
    icon: Paintbrush
  },
  {
    id: 4,
    title: "A Storefront Made to Shop",
    category: "Websites",
    summary: "A polished online store that makes product discovery and checkout feel simple.",
    metric: "E-commerce",
    metricLabel: "Web experience",
    href: "/services/ecommerce",
    imageGrad: "from-orange-600/40 to-red-900/60",
    icon: Smartphone
  },
  {
    id: 5,
    title: "The Social Edit",
    category: "Social Media",
    summary: "An on-brand content direction with a flexible set of graphics and templates.",
    metric: "Social content",
    metricLabel: "Creative direction",
    href: "/services/social-media-content",
    imageGrad: "from-zinc-600/40 to-slate-900/60",
    icon: Megaphone
  },
  {
    id: 6,
    title: "A Digital Campaign",
    category: "Digital Marketing",
    summary: "A focused campaign plan with channel-ready creative shaped around a clear goal.",
    metric: "Digital marketing",
    metricLabel: "Campaign planning",
    href: "/services/digital-marketing",
    imageGrad: "from-teal-600/40 to-emerald-900/60",
    icon: Megaphone
  },
  {
    id: 7,
    title: "A Clearer Customer Journey",
    category: "Websites",
    summary: "A service website organized to help visitors find information and get in touch.",
    metric: "Website design",
    metricLabel: "Structure + content",
    href: "/services/web-development",
    imageGrad: "from-cyan-600/40 to-blue-900/60",
    icon: Globe
  },
  {
    id: 8,
    title: "A Visual Content System",
    category: "Graphic Design",
    summary: "A reusable visual language for campaigns, presentations, and digital materials.",
    metric: "Visual design",
    metricLabel: "Reusable assets",
    href: "/services/graphic-design",
    imageGrad: "from-rose-600/40 to-red-900/60",
    icon: Layout
  },
  {
    id: 9,
    title: "A More Useful Mobile Experience",
    category: "Websites",
    summary: "A mobile-first website experience with focused navigation and clear calls to action.",
    metric: "Responsive design",
    metricLabel: "Mobile + desktop",
    href: "/services/web-development",
    imageGrad: "from-yellow-600/40 to-orange-900/60",
    icon: Smartphone
  },
  {
    id: 10,
    title: "A Campaign Landing Page",
    category: "Websites",
    summary: "A focused landing page that brings a campaign message, visuals, and next step together.",
    metric: "Landing page",
    metricLabel: "Design + development",
    href: "/services/web-development",
    imageGrad: "from-indigo-600/40 to-purple-900/60",
    icon: Layout
  }
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-32 bg-[#050505] relative border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-accent-electric text-sm font-medium mb-6">
              What we do
            </div>
            <h2 className="text-4xl md:text-5xl font-medium text-white mb-6 scroll-reveal-text">
              Digital Services, Made with Purpose
            </h2>
            <p className="text-lg text-white/50">
              Explore a few ways we can support your next brand, website, or digital campaign.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? "bg-accent-electric text-black shadow-[0_0_15px_rgba(78,163,224,0.3)]"
                    : "bg-transparent text-white/60 hover:bg-white/10 hover:text-white border border-white/10"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -5 }}
                key={project.id}
                className="group relative h-[400px] overflow-hidden rounded-3xl border border-white/10 bg-[#060606]"
              >
                {/* Background color shifts independently from the card motion */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.imageGrad} scale-105 opacity-40 transition duration-500 group-hover:scale-110 group-hover:opacity-75`}
                ></div>

                {/* Overlay gradient to ensure text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 to-black/20 group-hover:from-black group-hover:via-black/90 group-hover:to-black/40 transition-colors duration-500"></div>

                <div className="absolute inset-0 z-10 flex flex-col justify-end p-8">

                  {/* Top Category Badge */}
                  <div className="absolute top-6 left-6 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10 text-xs font-medium text-white/80 flex items-center gap-2">
                    <project.icon size={12} className="text-accent-electric" />
                    {project.category}
                  </div>

                   <h3 className="text-2xl font-medium text-white mb-2 translate-y-0 md:translate-y-8 md:group-hover:translate-y-0 transition-transform duration-500">
                    {project.title}
                  </h3>

                  <p className="text-white/60 text-sm leading-relaxed mb-6 translate-y-0 md:translate-y-8 md:group-hover:translate-y-0 transition-transform duration-500 delay-75 line-clamp-2">
                    {project.summary}
                  </p>

                  {/* Hidden metrics revealed on hover */}
                  <div className="overflow-hidden">
                    <div className="opacity-100 translate-y-0 md:opacity-0 md:group-hover:opacity-100 md:translate-y-8 md:group-hover:translate-y-0 transition-all duration-500 delay-150 flex items-center justify-between border-t border-white/10 pt-6 mt-2">
                      <div>
                        <div className="text-accent-electric font-medium text-lg leading-none mb-1">{project.metric}</div>
                        <div className="text-white/40 text-xs uppercase tracking-wider">{project.metricLabel}</div>
                      </div>

                      <Link href={project.href} className="text-sm font-medium text-white transition-colors hover:text-accent-electric focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-electric">
                        Explore service
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Soft border glow on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-accent-electric/30 rounded-3xl transition-colors duration-500 pointer-events-none shadow-[inset_0_0_40px_rgba(78,163,224,0)] group-hover:shadow-[inset_0_0_40px_rgba(78,163,224,0.1)]"></div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
