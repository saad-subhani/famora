"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const ScrollToContext = createContext<
  (target: HTMLElement | number) => void
>(() => undefined);

export default function SmoothScroll({
  children,
  active = true,
}: {
  children: ReactNode;
  active?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const scrollTo = useCallback((target: HTMLElement | number) => {
    const lenis = lenisRef.current;

    if (lenis) {
      lenis.scrollTo(target, { offset: typeof target === "number" ? 0 : -88 });
      return;
    }

    if (typeof target !== "number") {
      target.scrollIntoView({ behavior: "auto", block: "start" });
    } else {
      window.scrollTo({ top: target, behavior: "auto" });
    }
  }, []);

  useEffect(() => {
    if (!active) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const root = rootRef.current;
    let lenis: Lenis | null = null;
    let animationContext: gsap.Context | null = null;

    if (!reduceMotion) {
      lenis = new Lenis({
        duration: 0.9,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      let frame = 0;
      const raf = (time: number) => {
        lenis?.raf(time);
        frame = window.requestAnimationFrame(raf);
      };

      frame = window.requestAnimationFrame(raf);

      const handleAnchorClick = (event: MouseEvent) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        const source = event.target;
        if (!(source instanceof Element)) return;
        const link = source.closest<HTMLAnchorElement>("a[href]");
        if (!link || link.target === "_blank" || link.hasAttribute("download")) {
          return;
        }

        const url = new URL(link.href, window.location.href);
        if (
          url.origin !== window.location.origin ||
          url.pathname !== window.location.pathname ||
          url.search !== window.location.search ||
          !url.hash
        ) {
          return;
        }

        const target = document.getElementById(
          decodeURIComponent(url.hash.slice(1))
        );
        if (!target) return;

        event.preventDefault();
        if (url.hash !== window.location.hash) {
          window.history.pushState(
            null,
            "",
            `${url.pathname}${url.search}${url.hash}`
          );
        }
        scrollTo(target);
      };

      const handlePopState = () => {
        if (!window.location.hash) {
          scrollTo(0);
          return;
        }

        const target = document.getElementById(
          decodeURIComponent(window.location.hash.slice(1))
        );
        if (target) scrollTo(target);
      };

      document.addEventListener("click", handleAnchorClick);
      window.addEventListener("popstate", handlePopState);

      animationContext = gsap.context(() => {
        const mobile = window.matchMedia("(max-width: 767px)").matches;
        const distance = mobile ? 12 : 18;
        const duration = mobile ? 0.5 : 0.65;

        root
          ?.querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((trigger) => {
            const direction = trigger.dataset.reveal;
            const horizontal = direction === "left" || direction === "right";
            const x = direction === "left"
              ? -distance
              : direction === "right"
                ? distance
                : 0;
            const scale = direction === "scale" ? (mobile ? 0.9 : 0.94) : 1;
            const items = trigger.querySelectorAll<HTMLElement>(
              "[data-reveal-item]"
            );
            const targets: HTMLElement | NodeListOf<HTMLElement> = items.length
              ? items
              : trigger;

            gsap.fromTo(
              targets,
              {
                autoAlpha: 0,
                x,
                y: horizontal || direction === "scale" ? 0 : distance,
                scale,
              },
              {
                autoAlpha: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration,
                stagger: items.length ? 0.075 : 0,
                ease: "power2.out",
                clearProps: "opacity,visibility,transform",
                scrollTrigger: {
                  trigger,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          });

        const processTimeline = root?.querySelector<HTMLElement>(
          "[data-process-timeline]"
        );
        const processProgress = processTimeline?.querySelector<HTMLElement>(
          ".process-timeline-progress"
        );

        if (processTimeline && processProgress) {
          gsap.fromTo(
            processProgress,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: processTimeline,
                start: "top 72%",
                end: "bottom 72%",
                scrub: 0.35,
              },
            }
          );
        }
      }, root ?? undefined);

      ScrollTrigger.refresh();

      return () => {
        window.cancelAnimationFrame(frame);
        document.removeEventListener("click", handleAnchorClick);
        window.removeEventListener("popstate", handlePopState);
        animationContext?.revert();
        lenis?.destroy();
        lenisRef.current = null;
      };
    }

  }, [active, scrollTo]);

  return (
    <ScrollToContext.Provider value={scrollTo}>
      <div ref={rootRef} className="smooth-scroll-root">
        {children}
      </div>
    </ScrollToContext.Provider>
  );
}
