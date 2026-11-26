"use client";

import { useRef, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const hold = 0.65;
const transition = 1 - hold;
const imageOpen = "inset(0 0% 0 0%)";
const imageEntrance = "inset(0 100% 0 0%)";
const imageExit = "inset(0 0% 0 100%)";

function exhibitionTimeline(section: HTMLElement, setActive: (index: number) => void) {
  const select = gsap.utils.selector(section);
  const titles = select("[data-practice-heading]");
  const images = select("[data-practice-image]");
  const copy = select("[data-practice-copy]");
  let selected = -1;

  gsap.set(titles, { visibility: "hidden", yPercent: 108 });
  gsap.set(titles[0], { visibility: "visible", yPercent: 0 });
  gsap.set(images, { visibility: "hidden", clipPath: imageEntrance });
  gsap.set(images[0], { visibility: "visible", clipPath: imageOpen });
  gsap.set(copy, { visibility: "hidden", opacity: 0, y: 8 });
  gsap.set(copy[0], { visibility: "visible", opacity: 1, y: 0 });

  const timeline = gsap.timeline({
    paused: true,
    defaults: { ease: "power1.inOut" },
    onUpdate: () => {
      const index = Math.min(titles.length - 1, Math.floor(timeline.time() + transition / 2));
      if (index === selected) return;
      selected = index;
      setActive(index);
    },
  });

  titles.slice(1).forEach((_, offset) => {
    const next = offset + 1;
    const start = offset + hold;
    timeline
      .set([titles[next], images[next], copy[next]], { visibility: "visible" }, start)
      .to(titles[offset], { yPercent: -108, duration: transition }, start)
      .to(titles[next], { yPercent: 0, duration: transition }, start)
      .to(images[offset], { clipPath: imageExit, duration: transition }, start)
      .to(images[next], { clipPath: imageOpen, duration: transition }, start)
      .to(copy[offset], { opacity: 0, y: -8, duration: transition * 0.43 }, start)
      .to(copy[next], { opacity: 1, y: 0, duration: transition * 0.52 }, start + transition * 0.48)
      .set([titles[offset], images[offset], copy[offset]], { visibility: "hidden" }, next);
  });

  return timeline.to({}, { duration: hold });
}

export function usePracticeMotion(track: RefObject<HTMLDivElement | null>, setActive: (index: number) => void) {
  const scrollToDiscipline = useRef<((index: number) => void) | null>(null);

  useGSAP(() => {
    const section = track.current;
    const stage = section?.querySelector<HTMLElement>("[data-practice-stage]");
    if (!section || !stage) return;

    const media = gsap.matchMedia();
    media.add("(min-width: 48rem) and (prefers-reduced-motion: no-preference)", () => {
      const duration = section.querySelectorAll("[data-practice-heading]").length - 1 + hold;
      let motion: gsap.Context | undefined;
      let resizeFrame = 0;
      let top = 0;
      let travel = 0;

      const release = () => {
        motion?.revert();
        motion = undefined;
        scrollToDiscipline.current = null;
        section.removeAttribute("data-scrub");
        section.style.removeProperty("--practice-top");
        section.style.removeProperty("--practice-travel");
      };

      const measure = () => {
        top = Math.max(0, Math.floor((window.innerHeight - stage.offsetHeight) / 2));
        travel = Math.round(gsap.utils.clamp(270, 380, window.innerHeight * 0.34) * duration);
        section.style.setProperty("--practice-top", `${top}px`);
        section.style.setProperty("--practice-travel", `${travel}px`);
      };

      const syncStage = () => {
        if (stage.offsetHeight > window.innerHeight + 1) {
          if (motion) {
            release();
            ScrollTrigger.refresh(true);
          }
          return;
        }
        if (motion) return;

        section.setAttribute("data-scrub", "");
        measure();
        motion = gsap.context(() => {
          setActive(0);
          const animation = exhibitionTimeline(section, setActive);
          const trigger = ScrollTrigger.create({
            trigger: section,
            start: () => `top ${top}px`,
            end: () => `+=${travel}`,
            animation,
            scrub: 0.42,
            onRefreshInit: measure,
          });

          scrollToDiscipline.current = index => {
            const progress = (index + hold / 2) / animation.duration();
            window.scrollTo({ top: trigger.start + travel * progress, behavior: "smooth" });
          };
        }, section);
        ScrollTrigger.refresh(true);
      };

      const schedule = () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(syncStage);
      };
      const observer = new ResizeObserver(schedule);
      observer.observe(stage);
      window.addEventListener("resize", schedule);
      syncStage();

      return () => {
        observer.disconnect();
        window.removeEventListener("resize", schedule);
        cancelAnimationFrame(resizeFrame);
        release();
      };
    });

    return () => media.revert();
  }, { scope: track });

  return scrollToDiscipline;
}
