"use client";

import { Children, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

function cx(...parts: Array<string | undefined | false | null>) {
  return parts.filter(Boolean).join(" ");
}

export interface FlowSectionProps {
  id?: string;
  className?: string;
  panelClassName?: string;
  style?: CSSProperties;
  children: ReactNode;
  "aria-label"?: string;
}

export function FlowSection({
  id,
  className,
  panelClassName,
  style,
  children,
  "aria-label": ariaLabel,
}: FlowSectionProps) {
  return (
    <section id={id} data-flow-section aria-label={ariaLabel} className={cx("relative min-h-[68svh] w-full overflow-visible bg-transparent px-2 pb-2 sm:px-3 sm:pb-3", className)}>
      <div
        data-flow-inner
        className={cx("flow-art-container relative flex min-h-[calc(68svh_-_8px)] w-full flex-col justify-between gap-7 overflow-hidden rounded-[28px] px-4 py-7 sm:min-h-[calc(68svh_-_12px)] sm:px-5 sm:py-9 lg:px-7 lg:py-12", panelClassName)}
        style={{ transformOrigin: "bottom left", ...style }}
      >
        {children}
      </div>
    </section>
  );
}

type FlowArtProps = {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

export default function FlowArt({ children, className, "aria-label": ariaLabel = "Studio story" }: FlowArtProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionCount = Children.count(children);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches);
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useGSAP(
    () => {
      if (!containerRef.current || reducedMotion) return;

      const sections = Array.from(containerRef.current.querySelectorAll<HTMLElement>("[data-flow-section]"));
      const triggers: ScrollTrigger[] = [];

      sections.forEach((section, index) => {
        gsap.set(section, { zIndex: index + 1 });
        const inner = section.querySelector<HTMLElement>(".flow-art-container");
        if (!inner) return;

        if (index > 0) {
          gsap.set(inner, { rotation: 4, yPercent: 8, scale: 0.97, borderRadius: 28, transformOrigin: "bottom left" });
          const tween = gsap.to(inner, {
            rotation: 0,
            yPercent: 0,
            scale: 1,
            borderRadius: 28,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top 38%",
              scrub: true,
            },
          });
          if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
        }

        const accents = Array.from(section.querySelectorAll<HTMLElement>("[data-flow-accent]"));
        accents.forEach((accent, accentIndex) => {
          const direction = accentIndex % 2 === 0 ? 1 : -1;
          const tween = gsap.fromTo(
            accent,
            { xPercent: direction * -12, yPercent: 14, rotation: direction * -12, scale: 0.82 },
            {
              xPercent: direction * 12,
              yPercent: -12,
              rotation: direction * 18,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
          if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
        });

        if (index < sections.length - 1) {
          triggers.push(
            ScrollTrigger.create({
              trigger: section,
              start: "bottom bottom",
              end: "bottom top",
              pin: true,
              pinSpacing: false,
            }),
          );
        }
      });

      ScrollTrigger.refresh();
      return () => triggers.forEach((trigger) => trigger.kill());
    },
    { scope: containerRef, dependencies: [sectionCount, reducedMotion] },
  );

  return (
    <div ref={containerRef} aria-label={ariaLabel} className={cx("w-full overflow-x-hidden bg-transparent", className)}>
      {children}
    </div>
  );
}
