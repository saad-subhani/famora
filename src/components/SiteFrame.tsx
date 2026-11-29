"use client";

import { useCallback, useState, type ReactNode } from "react";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";

export default function SiteFrame({ children }: { children: ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const handlePreloaderComplete = useCallback(() => setLoaded(true), []);

  return (
    <>
      {!loaded && <Preloader onComplete={handlePreloaderComplete} />}
      <CustomCursor />
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      >
        <SmoothScroll active={loaded}>
          <Navigation />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </div>
    </>
  );
}
