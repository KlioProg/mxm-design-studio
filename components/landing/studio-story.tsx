import type { ReactNode } from "react";
import { Arrow, Photograph, pillAction, pillArrow, TextRollover, sectionOffset } from "./editorial";
import { PracticeIndex } from "./practice-index";
import { studio } from "./studio-content";

const studioActionClass = `${pillAction} bg-ink text-paper`;

function Statement({ text, indent, children }: { text: string; indent: string; children?: ReactNode }) {
  return (
    <div data-statement-reveal="" className="after:block after:h-(--statement-travel)">
      <div data-statement-stage="" className="sticky top-(--statement-top) flex min-h-[75svh] flex-col justify-center py-12 md:min-h-svh md:py-16">
        <p data-statement-copy="" className={`font-display text-statement leading-[1.13] font-normal tracking-tight text-black ${indent}`}>
          {text.split(/(\s+)/).map((part, index) => (
            part.trim() ? <span key={index} data-statement-word="">{part}</span> : part
          ))}
        </p>
        {children}
      </div>
    </div>
  );
}

export function StudioApproach() {
  return (
    <section aria-label="Our approach" className={sectionOffset}>
      <Statement text={studio.approach} indent="indent-[clamp(2.5rem,11vw,16rem)]">
        <a href="#info" className={`${studioActionClass} mt-[clamp(2rem,4vw,4.5rem)]`}>
          <TextRollover text="Discover our studio" />
          <span className={pillArrow}><Arrow direction="right" /></span>
        </a>
      </Statement>
    </section>
  );
}

export function StudioStory() {
  return (
    <section id="info" aria-labelledby="studio-title" className={`page-container ${sectionOffset} pt-[clamp(2rem,5vw,6rem)]`}>
      <h2 id="studio-title" className="sr-only">Our studio</h2>
      <div id="about-our-studio" className={sectionOffset}>
        <Statement text={studio.intro} indent="indent-[clamp(2.5rem,18vw,22rem)]" />
      </div>
    </section>
  );
}

export function ArchitecturalThinking() {
  return (
    <section data-architecture-narrative="" aria-labelledby="thinking-title" className="page-container pt-[clamp(3.5rem,7vw,7rem)] text-black">
      <div className="grid grid-cols-12 items-start gap-x-grid gap-y-7">
        <div data-interlude-model="" className="relative col-span-7 aspect-[7/4] mix-blend-multiply md:col-span-3 md:col-start-2">
          <Photograph src="/work/samal-model.webp" alt="Isometric model of the Samal Rest House, terraces and planted grounds" sizes="(min-width: 768px) 24vw, 55vw" fit="contain" />
        </div>
        <div className="relative col-span-11 col-start-2 aspect-[5/3] overflow-hidden bg-surface md:col-span-7 md:col-start-6 md:mt-[clamp(2.75rem,7vw,6.5rem)]">
          <div data-interlude-exterior="" className="absolute inset-0">
            <Photograph src="/work/samal-veranda.webp" alt="Samal Rest House visualization with deep eaves shading the open veranda" sizes="(min-width: 768px) 57vw, 88vw" />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center pt-14 pb-10 md:min-h-svh md:py-16">
        <div className="grid gap-5 md:grid-cols-12 md:gap-grid lg:items-end">
          <h2 id="thinking-title" className="-mb-[0.1em] overflow-clip pb-[0.1em] font-display text-[clamp(2.75rem,13.2vw,3.1rem)] leading-[0.98] font-normal tracking-[-0.04em] md:col-span-7 md:text-[clamp(3.1rem,7.5vw,8.5rem)]">
            <span className="block">Beyond form.</span>
          </h2>
          <p data-thinking-description="" className="max-w-[38ch] text-base leading-snug font-normal md:col-span-5 md:text-lg">
            We design for the people who use a space and the climate they live in. At the Samal Rest House, an open plan follows the hilltop, framing views and connecting daily life to the outdoors.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-12 items-start gap-x-grid gap-y-7 pb-[clamp(2rem,5vw,6rem)]">
        <figure className="col-span-7 col-start-6 md:col-span-4 md:col-start-9 md:row-start-1 md:mt-[clamp(2rem,6vw,6rem)]">
          <div className="relative aspect-[5/4]">
            <Photograph src="/work/samal-site-plan.webp" alt="Site plan showing the house, gardens and hilltop contours" sizes="(min-width: 768px) 32vw, 55vw" fit="contain" className="mix-blend-multiply" />
          </div>
          <figcaption className="mt-2 text-xs md:text-sm">Site plan · Samal Rest House, Island Garden City of Samal</figcaption>
        </figure>
        <div className="col-span-10 md:col-span-7 md:col-start-1 md:row-start-1">
          <div className="relative aspect-[8/5] overflow-hidden bg-surface">
            <Photograph src="/work/samal-interior.webp" alt="Daylight crosses timber finishes and the floor of a Samal Rest House bedroom" sizes="(min-width: 768px) 57vw, 80vw" />
          </div>
          <p className="mt-3 max-w-[34ch] text-sm leading-snug font-normal md:text-base">
            Deep eaves shade the veranda. Continuous windows bring daylight and natural ventilation into the rooms.
          </p>
        </div>
      </div>
    </section>
  );
}

export function StudioPractice() {
  return (
    <section id="practice" aria-labelledby="practice-title" className={`page-container ${sectionOffset} text-black`}>
      <PracticeIndex />
    </section>
  );
}
