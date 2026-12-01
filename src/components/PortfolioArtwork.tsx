import type { CSSProperties } from "react";
import type { PortfolioProject } from "@/data/portfolio";

const palettes = [
  { background: "#42210f", accent: "#fb923c", glow: "rgba(251,146,60,.45)" },
  { background: "#152c29", accent: "#a3e635", glow: "rgba(163,230,53,.32)" },
  { background: "#102f47", accent: "#38bdf8", glow: "rgba(56,189,248,.35)" },
  { background: "#38241f", accent: "#fda4af", glow: "rgba(253,164,175,.38)" },
  { background: "#302516", accent: "#fbbf24", glow: "rgba(251,191,36,.35)" },
  { background: "#192447", accent: "#818cf8", glow: "rgba(129,140,248,.38)" },
];

export default function PortfolioArtwork({ project, compact = false }: { project: PortfolioProject; compact?: boolean }) {
  const paletteIndex = Array.from(project.slug).reduce((sum, char) => sum + char.charCodeAt(0), 0) % palettes.length;
  const palette = palettes[paletteIndex];
  const style = {
    "--art-background": palette.background,
    "--art-accent": palette.accent,
    "--art-glow": palette.glow,
  } as CSSProperties;

  return (
    <div className={`portfolio-artwork relative isolate h-full w-full overflow-hidden ${compact ? "min-h-[220px]" : "min-h-[300px]"}`} style={style}>
      {project.imageUrl ? (
        <img className="absolute inset-0 h-full w-full object-cover" src={project.imageUrl} alt={`${project.name} portfolio`} />
      ) : (
        <>
          <div className="portfolio-art-glow absolute -right-[10%] -top-[20%] h-[75%] w-[75%] rounded-full blur-[65px]" />
          <div aria-hidden="true" className="portfolio-art-grid absolute inset-0 opacity-35" />
          <div aria-hidden="true" className="absolute -bottom-1/3 -left-[10%] h-[70%] w-[75%] -rotate-12 rounded-[42%] border border-white/15" />
          <div aria-hidden="true" className="absolute -bottom-[42%] -right-[20%] h-[85%] w-[85%] rounded-full border border-white/10" />
          <div className="absolute inset-0 flex flex-col justify-between p-7 md:p-9">
            <span className="text-[10px] font-semibold uppercase tracking-[.28em] text-white/55">Selected project</span>
            <div className="relative z-10 max-w-[90%]">
              <span className="mb-4 block h-1 w-10 rounded-full bg-[var(--art-accent)]" />
              <p className="font-general text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">{project.name}</p>
              <p className="mt-3 text-xs font-medium uppercase tracking-[.19em] text-white/60">{project.category}</p>
            </div>
          </div>
        </>
      )}
      {project.imageUrl && <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/15" />}
      {project.imageUrl && <p className="absolute bottom-7 left-7 text-[10px] font-semibold uppercase tracking-[.28em] text-white/85">{project.name}</p>}
    </div>
  );
}
