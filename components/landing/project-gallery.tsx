"use client";

import { Fragment, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Arrow, interactivePhoto, label, Photograph, TextRollover, sectionOffset } from "./editorial";
import type { Project } from "./studio-content";

const compositions = [
  { position: "col-span-11 md:col-span-7", ratio: "aspect-[4/3]", sizes: "(min-width: 768px) 58vw, 92vw" },
  { position: "col-span-9 col-start-4 md:col-span-5 md:col-start-8", ratio: "aspect-[4/5]", sizes: "(min-width: 768px) 42vw, 75vw" },
  { position: "col-span-10 col-start-2 md:col-span-7 md:col-start-3", ratio: "aspect-[7/5]", sizes: "(min-width: 768px) 58vw, 84vw" },
  { position: "col-span-10 md:col-span-6", ratio: "aspect-[5/4]", sizes: "(min-width: 768px) 50vw, 84vw" },
];

export function ProjectGallery({ projects, title, approach }: { projects: Project[]; title: string; approach: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState<number | null>(null);
  const project = projects[selected ?? 0];
  const change = (direction: number) => select(index => ((index ?? 0) + direction + projects.length) % projects.length);

  return (
    <section id="projects" aria-labelledby="projects-title" className={`page-container ${sectionOffset} pt-[clamp(5rem,12vw,14rem)]`}>
      <h2 id="projects-title" className="mb-5 text-lg font-bold tracking-tight md:mb-7 md:text-2xl">{title}</h2>
      <div className="grid gap-y-[clamp(4.5rem,13vw,16rem)]">
        {projects.map((work, index) => {
          const { position, ratio, sizes } = compositions[index % compositions.length];
          const parallax = index === 0 || index === 3;
          return (
            <Fragment key={work._id}>
              <div className="grid grid-cols-12">
                <Button type="button" variant="project" size="content" className={position} aria-label={`View ${work.title}`} aria-haspopup="dialog"
                  onClick={() => { select(index); dialog.current?.showModal(); }}>
                  <span data-image-reveal={parallax ? "" : undefined} className={`relative block overflow-hidden bg-surface ${ratio}`}>
                    <span data-parallax-image={parallax ? "" : undefined} className="absolute inset-0">
                      {work.image && <Photograph src={work.image} alt="" sizes={sizes} className={interactivePhoto} />}
                    </span>
                  </span>
                  <span className="mt-3 flex items-start justify-between gap-3 text-sm leading-tight tracking-tight md:text-base">
                    <span>
                      <TextRollover text={work.title} className="font-bold" />
                      {work.location && <span className="block font-normal">{work.location}</span>}
                    </span>
                    <Arrow />
                  </span>
                </Button>
              </div>
              {index === 2 && approach}
            </Fragment>
          );
        })}
      </div>
      {project && <dialog ref={dialog} aria-labelledby="project-title" className="fixed inset-0 m-auto max-h-[94dvh] w-[min(94vw,72rem)] overflow-y-auto bg-paper p-4 text-ink backdrop:bg-ink/85 md:p-6"
        onClose={() => select(null)}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") change(-1);
          if (event.key === "ArrowRight") change(1);
        }}>
        <div className="flex items-center justify-between gap-4">
          <h3 id="project-title" aria-live="polite" className="text-2xl font-bold tracking-tight">{project.title}</h3>
          <Button type="button" variant="ghost" onClick={() => dialog.current?.close()}><TextRollover text="Close ×" /></Button>
        </div>
        {selected !== null && project.image && <div className="relative my-3 h-[58dvh] bg-surface">
          <Photograph src={project.image} alt={project.title} sizes="(min-width: 1152px) 1100px, 90vw" fit="contain" eager />
        </div>}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-normal">{[project.location, project.year].filter(Boolean).join(" · ")}</p>
          {projects.length > 1 && <div className={`flex items-center gap-4 ${label}`}>
            <Button variant="ghost" onClick={() => change(-1)} type="button"><TextRollover text="← Previous" /></Button>
            <Button variant="ghost" onClick={() => change(1)} type="button"><TextRollover text="Next →" /></Button>
          </div>}
        </div>
        {project.shortDescription && <p className="mt-2 max-w-prose">{project.shortDescription}</p>}
      </dialog>}
    </section>
  );
}
