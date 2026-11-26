"use client";

import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function revealStatement(track: HTMLElement) {
  const stage = track.querySelector<HTMLElement>("[data-statement-stage]");
  const words = track.querySelectorAll("[data-statement-word]");
  if (!stage || !words.length) return;

  let top = 0;
  let revealDistance = 0;
  const measure = () => {
    const viewport = window.innerHeight;
    top = Math.max(0, Math.round((viewport - stage.offsetHeight) / 2));
    // Let the viewport stage release naturally when the copy needs more room.
    revealDistance = stage.offsetHeight <= viewport + 1
      ? Math.round(gsap.utils.clamp(viewport * 0.48, viewport * 0.8, words.length * 20))
      : 0;
    const readingDistance = revealDistance ? Math.round(viewport * 0.12) : 0;
    track.style.setProperty("--statement-top", revealDistance ? `${top}px` : "auto");
    track.style.setProperty("--statement-travel", `${revealDistance + readingDistance}px`);
  };

  measure();
  gsap.fromTo(words, { color: "#737373" }, {
    color: "#000000",
    duration: 0.3,
    stagger: 0.1,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: track,
      start: () => revealDistance ? `top ${top}px` : "top 92%",
      end: () => revealDistance ? `+=${revealDistance}` : "bottom 35%",
      scrub: true,
      onRefreshInit: measure,
    },
  });

  return () => {
    track.style.removeProperty("--statement-top");
    track.style.removeProperty("--statement-travel");
  };
}

function revealArchitecture(section: HTMLElement) {
  const model = section.querySelector<HTMLElement>("[data-interlude-model]");
  const exterior = section.querySelector<HTMLElement>("[data-interlude-exterior]");
  const frame = exterior?.parentElement;
  const title = section.querySelector<HTMLElement>("#thinking-title");
  const titleLine = title?.firstElementChild;
  const description = section.querySelector<HTMLElement>("[data-thinking-description]");
  if (!model || !exterior || !frame || !title || !titleLine || !description) return;

  const scrollAt = (element: HTMLElement, viewportRatio: number) =>
    window.scrollY + element.getBoundingClientRect().top - window.innerHeight * viewportRatio;
  const modelEnd = () => scrollAt(model, 0.49);
  const parallaxStart = () => Math.max(modelEnd(), scrollAt(frame, 0.78));
  // Reserve a quiet beat between the last movement inside the exterior and the first line of type.
  const titleStart = () => Math.max(scrollAt(title, 0.8), parallaxStart() + window.innerHeight * 0.22);

  gsap.from(model, {
    clipPath: "inset(0 0 14% 0)",
    ease: "none",
    scrollTrigger: { trigger: model, start: "top 61%", end: modelEnd, scrub: true },
  });

  gsap.fromTo(exterior, { scale: 1.08, yPercent: -2.6 }, {
    yPercent: 2.6,
    ease: "none",
    scrollTrigger: {
      trigger: frame,
      start: parallaxStart,
      end: () => titleStart() - window.innerHeight * 0.09,
      scrub: true,
    },
  });

  gsap.timeline({
    defaults: { ease: "power1.inOut" },
    scrollTrigger: {
      trigger: title,
      start: titleStart,
      end: () => titleStart() + gsap.utils.clamp(145, 260, window.innerHeight * 0.24),
      scrub: true,
    },
  })
    .from(titleLine, { yPercent: 110, duration: 0.68 })
    .from(description, { opacity: 0, y: 10, duration: 0.6 }, ">0.08");
}

export function useLandingMotion(scope: RefObject<HTMLDivElement | null>) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    const select = gsap.utils.selector(scope);
    const closing = select("[data-closing-experience]")[0];

    if (closing && scope.current) {
      ScrollTrigger.create({
        trigger: closing,
        start: "top 80%",
        end: () => ScrollTrigger.maxScroll(window) + 1,
        toggleClass: { targets: scope.current, className: "invitation-visible" },
      });
    }

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(select("[data-hero-line]"), { duration: 0.9, ease: "power3.out", yPercent: 110, stagger: 0.1 });

      const restoreStatements = select("[data-statement-reveal]").map(revealStatement);
      select("[data-architecture-narrative]").forEach(revealArchitecture);

      select("[data-image-reveal], [data-hero-image]").forEach(frame => {
        gsap.from(frame, {
          clipPath: "inset(9% 0 0 0)",
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: frame, start: "top 94%", once: true },
        });
      });

      return () => restoreStatements.forEach(restore => restore?.());
    });

    media.add("(min-width: 48rem) and (prefers-reduced-motion: no-preference)", () => {
      select("[data-parallax-image]").forEach(image => {
        gsap.fromTo(image, { scale: 1.1, yPercent: -4 }, {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: 0.8 },
        });
      });
    });

    const surface = scope.current;
    let refreshFrame = 0;
    const refreshAfterImage = (event: Event) => {
      if (!(event.target instanceof HTMLImageElement) || !event.target.closest("[data-hero-image], [data-architecture-narrative], #practice")) return;
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh(true));
    };
    surface?.addEventListener("load", refreshAfterImage, true);

    let mounted = true;
    void document.fonts.ready.then(() => { if (mounted) ScrollTrigger.refresh(); });

    return () => {
      mounted = false;
      cancelAnimationFrame(refreshFrame);
      surface?.removeEventListener("load", refreshAfterImage, true);
      media.revert();
    };
  }, { scope });
}
