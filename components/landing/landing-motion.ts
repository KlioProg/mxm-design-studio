"use client";

import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const apertures: Record<string, string> = {
  left: "inset(0 80% 0 0)",
  right: "inset(0 0 0 80%)",
  center: "inset(0 40% 0 40%)",
  bottom: "inset(80% 0 0 0)",
};

function revealOpening(frame: HTMLElement) {
  const mask = frame.querySelector<HTMLElement>("[data-opening-image]");
  const image = mask?.querySelector("img");
  if (!mask || !image) return;

  const opening = apertures[frame.dataset.architecturalOpening ?? "center"] ?? apertures.center;
  gsap.timeline({
    defaults: { duration: 1, ease: "none" },
    scrollTrigger: {
      trigger: frame,
      start: "top 88%",
      end: () => `+=${gsap.utils.clamp(180, 380, window.innerHeight * 0.38)}`,
      scrub: 0.95,
    },
  })
    .fromTo(mask, { clipPath: opening }, { clipPath: "inset(0% 0% 0% 0%)" }, 0)
    .fromTo(image, { scale: 1.08 }, { scale: 1 }, 0);
}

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
  const rendering = section.querySelector<HTMLElement>("[data-interlude-rendering]");
  const frame = rendering?.parentElement;
  const title = section.querySelector<HTMLElement>("#thinking-title");
  const titleLine = title?.firstElementChild;
  const description = section.querySelector<HTMLElement>("[data-thinking-description]");
  if (!model || !exterior || !rendering || !frame) return;

  const scrollAt = (element: HTMLElement, viewportRatio: number) =>
    window.scrollY + element.getBoundingClientRect().top - window.innerHeight * viewportRatio;
  const modelEnd = () => scrollAt(model, 0.49);
  const renderingStart = () => {
    const top = gsap.utils.clamp(0.3, 0.6, 0.96 - frame.offsetHeight / window.innerHeight);
    return Math.max(modelEnd(), scrollAt(frame, top));
  };
  const renderingEnd = () => renderingStart() + gsap.utils.clamp(160, 320, window.innerHeight * 0.26);

  gsap.fromTo(model, { clipPath: "inset(0 0 14% 0)" }, {
    clipPath: "inset(0 0 0% 0)",
    ease: "none",
    scrollTrigger: { trigger: model, start: "top 61%", end: modelEnd, scrub: true },
  });

  // Keep the drawing fixed as the rendering opens across it.
  gsap.timeline({
    defaults: { duration: 1, ease: "none" },
    scrollTrigger: {
      trigger: frame,
      start: renderingStart,
      end: renderingEnd,
      scrub: true,
    },
  })
    .fromTo(rendering, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }, 0)
    .fromTo(exterior, { scale: 1.06, yPercent: -2.1 }, { yPercent: 2.1 }, 0);

  if (!title || !titleLine || !description) return;
  const titleStart = () => Math.max(scrollAt(title, 0.8), renderingEnd() + window.innerHeight * 0.09);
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

export function useLandingMotion(scope: RefObject<HTMLDivElement | null>, enabled = true) {
  useGSAP(() => {
    if (!enabled) return;
    const media = gsap.matchMedia();
    const select = gsap.utils.selector(scope);
    const selectImages = (selector: string) => select(selector).filter(frame => {
      const owner = frame.closest("[data-gallery-motion]");
      return !owner || owner === scope.current;
    });
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const title = select("[data-route-arrival] h1")[0];
      if (title) gsap.fromTo(title, { clipPath: "inset(0 0 0 5%)" }, {
        clipPath: "inset(0 0 0 0%)",
        clearProps: "clipPath",
        duration: 0.42,
        ease: "power2.out",
      });
      gsap.from(select("[data-hero-line]"), { duration: 0.9, ease: "power3.out", yPercent: 110, stagger: 0.1 });

      const restoreStatements = select("[data-statement-reveal]").map(revealStatement);
      select("[data-architecture-narrative]").forEach(revealArchitecture);
      select("[data-architectural-opening]").forEach(revealOpening);

      const revealInsets: Record<string, string> = {
        bottom: "inset(0 0 10% 0)",
        left: "inset(0 0 0 10%)",
        right: "inset(0 10% 0 0)",
        interior: "inset(0 0 0 18%)",
      };
      selectImages("[data-image-reveal], [data-hero-image]").forEach(frame => {
        const heroImage = frame.getAttribute("data-hero-image");
        const inset = revealInsets[heroImage ?? frame.getAttribute("data-image-reveal") ?? ""] ?? "inset(9% 0 0 0)";
        gsap.fromTo(frame, { clipPath: inset }, {
          clipPath: "inset(0% 0% 0% 0%)",
          clearProps: "clipPath",
          duration: heroImage ? 1.05 : 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: frame, start: "top 94%", once: true },
        });
      });

      return () => restoreStatements.forEach(restore => restore?.());
    });

    media.add("(min-width: 48rem) and (prefers-reduced-motion: no-preference)", () => {
      selectImages("[data-parallax-image]").forEach(image => {
        const gallery = image.getAttribute("data-parallax-image") === "gallery";
        const travel = gallery ? 2.4 : 4;
        gsap.fromTo(image, { scale: gallery ? 1.06 : 1.1, yPercent: -travel }, {
          yPercent: travel,
          ease: "none",
          scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: 0.8 },
        });
      });
    });

    const surface = scope.current;
    let refreshFrame = 0;
    const refreshAfterImage = (event: Event) => {
      if (!(event.target instanceof HTMLImageElement) || !event.target.closest("[data-hero-image], [data-architectural-opening], [data-architecture-narrative], #practice")) return;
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
  }, { scope, dependencies: [enabled], revertOnUpdate: true });
}
