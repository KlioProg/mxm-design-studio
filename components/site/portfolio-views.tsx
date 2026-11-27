"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow, photoCorners, Photograph, TextRollover } from "@/components/landing/editorial";
import { useLandingMotion } from "@/components/landing/landing-motion";
import { ProjectFigures } from "@/components/landing/project-gallery";
import { projectHref, type Project } from "@/components/landing/studio-content";

gsap.registerPlugin(Flip, ScrollTrigger);

const views = ["Gallery", "Index"] as const;
type View = (typeof views)[number];

export function PortfolioViews({ projects }: { projects: Project[] }) {
  const mode: View = useSearchParams().get("view") === "index" ? "Index" : "Gallery";
  const [index, setIndex] = useState(0);
  const preview = projects[index] ?? projects[0];
  const gallery = useRef<HTMLDivElement>(null);
  const entry = useRef<HTMLDivElement>(null);
  const pending = useRef<{ state: Flip.FlipState; projectId: string } | null>(null);
  useLandingMotion(gallery, mode === "Gallery");

  function change(next: View) {
    if (mode === next) return;
    const image = mode === "Gallery"
      ? gallery.current?.querySelector(`[data-flip-id="${CSS.escape(preview._id)}"]`)
      : entry.current;
    if (image && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const bounds = image.getBoundingClientRect();
      if (bounds.bottom > 0 && bounds.top < window.innerHeight) {
        pending.current = { state: Flip.getState(image), projectId: preview._id };
      }
    }
    const url = new URL(window.location.href);
    if (next === "Index") url.searchParams.set("view", "index");
    else url.searchParams.delete("view");
    window.history.replaceState(null, "", url);
  }

  useLayoutEffect(() => {
    ScrollTrigger.refresh();
    const snapshot = pending.current;
    pending.current = null;
    if (!snapshot) return;
    const image = mode === "Index" ? entry.current
      : gallery.current?.querySelector(`[data-flip-id="${CSS.escape(snapshot.projectId)}"]`);
    if (!image) return;
    const motion = Flip.from(snapshot.state, { targets: image, scale: true, duration: 0.52, ease: "power2.inOut" });
    return () => { motion.progress(1).kill(); };
  }, [mode]);

  return (
    <>
      <div role="group" aria-label="View works as" className="mb-[clamp(2rem,5vw,5rem)] flex gap-6 text-sm font-normal md:text-base">
        {views.map(view => (
          <button key={view} type="button" aria-pressed={mode === view} onClick={() => change(view)}
            className="group/rollover relative min-h-11 cursor-pointer after:absolute after:bottom-1 after:left-0 after:h-0.5 after:w-4 after:origin-left after:scale-x-0 after:bg-current aria-pressed:after:scale-x-100 motion-safe:after:transition-transform">
            <TextRollover text={view} />
          </button>
        ))}
      </div>
      <div hidden={mode !== "Gallery"} data-gallery-motion="" ref={gallery}>
        <ProjectFigures projects={projects} />
      </div>
      {mode === "Index" && (
        <div className="grid items-start gap-y-8 lg:grid-cols-12 lg:gap-x-grid">
          <figure className="ml-auto w-[82%] lg:sticky lg:top-24 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:w-full">
            <div ref={entry} data-flip-id={preview._id} className={`relative aspect-[8/5] bg-surface ${photoCorners}`}>
              {preview.image && <Photograph src={preview.image} alt={preview.alt ?? preview.title} sizes="(min-width: 1024px) 41vw, 82vw" />}
            </div>
            <figcaption className="mt-2 text-caption font-normal md:text-sm">{preview.title}</figcaption>
          </figure>
          <ul className="grid gap-4 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:gap-1">
            {projects.map((project, rank) => (
              <li key={project._id}>
                <Link href={projectHref(project)} onPointerEnter={event => { if (event.pointerType !== "touch") setIndex(rank); }} onFocus={() => setIndex(rank)}
                  className="group/rollover grid min-h-12 grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-2 font-normal lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]">
                  <TextRollover text={project.title} className="text-base leading-tight md:text-xl" />
                  <span className="col-start-2 row-start-1 inline-flex items-baseline gap-2 text-caption lg:col-start-3 lg:text-sm">{project.year}<Arrow /></span>
                  <span className="col-start-1 row-start-2 text-caption leading-snug lg:col-start-2 lg:row-start-1 lg:text-sm">
                    {[project.category, project.location, project.status].filter(Boolean).join(" · ")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
