import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultPortfolio, getPortfolioProject } from "@/data/portfolio";
import PortfolioDetail from "@/components/PortfolioDetail";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return defaultPortfolio.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getPortfolioProject(params.slug);
  return {
    title: project ? `${project.name} | Portfolio` : "Portfolio Project | Nooh Hamid",
    description: project?.description ?? "Explore selected social media, video, and digital promotion work.",
  };
}

export default function PortfolioProjectPage({ params }: { params: { slug: string } }) {
  const project = getPortfolioProject(params.slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <PortfolioDetail project={project} />
      <Footer />
    </>
  );
}
