"use client";

import React, { useEffect, useState } from "react";

interface CosmicParallaxBgProps {
  /** Main heading displayed in the center. */
  head: string;
  /** Comma-separated phrases shown below the heading. */
  text: string;
  /** Whether the star layers keep moving. Defaults to true. */
  loop?: boolean;
  /** Optional class name for the outer section. */
  className?: string;
}

const generateStarBoxShadow = (count: number, width: number, height: number): string => {
  const shadows: string[] = [];

  for (let index = 0; index < count; index += 1) {
    const x = Math.floor(Math.random() * width);
    const y = Math.floor(Math.random() * height);
    shadows.push(x + "px " + y + "px #dcecff");
  }

  return shadows.join(", ");
};

export function CosmicParallaxBg({
  head,
  text,
  loop = true,
  className = "",
}: CosmicParallaxBgProps) {
  const [smallStars, setSmallStars] = useState("");
  const [mediumStars, setMediumStars] = useState("");
  const [bigStars, setBigStars] = useState("");

  useEffect(() => {
    const updateStars = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const density = Math.min(1.35, Math.max(0.65, (width * height) / (1440 * 900)));

      setSmallStars(generateStarBoxShadow(Math.round(180 * density), width, height));
      setMediumStars(generateStarBoxShadow(Math.round(70 * density), width, height));
      setBigStars(generateStarBoxShadow(Math.round(24 * density), width, height));
    };

    updateStars();
    window.addEventListener("resize", updateStars);
    return () => window.removeEventListener("resize", updateStars);
  }, []);

  const textParts = text.split(",").map((part) => part.trim()).filter(Boolean);
  const iterationCount = loop ? "infinite" : 1;

  return (
    <section
      id="hero"
      aria-labelledby="cosmic-title"
      className={"cosmic-parallax-container " + className}
    >
      <div aria-hidden="true" className="cosmic-stars cosmic-stars-small" style={{ boxShadow: smallStars, animationIterationCount: iterationCount }} />
      <div aria-hidden="true" className="cosmic-stars cosmic-stars-medium" style={{ boxShadow: mediumStars, animationIterationCount: iterationCount }} />
      <div aria-hidden="true" className="cosmic-stars cosmic-stars-large" style={{ boxShadow: bigStars, animationIterationCount: iterationCount }} />

      <div aria-hidden="true" className="cosmic-horizon">
        <div className="cosmic-glow" />
        <div className="cosmic-earth" />
      </div>

      <div className="cosmic-content">
        <p className="cosmic-eyebrow">Pakistan / Brand / Web / Digital</p>
        <h1 id="cosmic-title" className="cosmic-title">{head.toUpperCase()}</h1>

        <div className="cosmic-subtitle" aria-label={textParts.join(", ")}>
          {textParts.map((part, index) => (
            <React.Fragment key={index}>
              <span className="cosmic-subtitle-part" style={{ animationDelay: String(index * 160) + "ms" }}>
                {part}
              </span>
              {index < textParts.length - 1 && (
                <span aria-hidden="true" className="cosmic-subtitle-divider">/</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <p className="cosmic-description">
          A digital agency for brand strategy, websites, and marketing with a clear point of view.
        </p>

        <div className="cosmic-actions">
          <a href="#services" className="cosmic-primary-action">Explore services</a>
          <a href="#contact" className="cosmic-secondary-action">Start a conversation</a>
        </div>
      </div>

      <div aria-hidden="true" className="cosmic-scroll-hint">Scroll to explore</div>
    </section>
  );
}