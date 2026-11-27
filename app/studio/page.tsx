import type { Metadata } from "next";
import Link from "next/link";
import { darkPillAction, Photograph, PillLabel } from "@/components/landing/editorial";
import { pageTitle, SitePage } from "@/components/site/site-page";

export const metadata: Metadata = {
  title: "Studio | MXM Design Studio",
  description: "Meet the Davao City architecture and design studio and the disciplines that come together in its work.",
};

const disciplines = [
  ["Architecture and planning", "Building design and site planning for homes, workplaces and mixed-use developments, including the adaptation of existing buildings."],
  ["Architectural interiors", "Interior layouts, finishes and details developed in relation to the architecture and the people who use it."],
  ["Allied engineering", "Civil and structural design, mechanical and electrical systems, and plumbing and sanitary design."],
  ["Design consulting and project management", "Advice on design and building systems, with coordination across disciplines as the project develops."],
  ["Construction", "Build services delivered through partner contractors."],
] as const;

export default function StudioPage() {
  return (
    <SitePage current="studio">
      <section aria-labelledby="studio-title" className="page-container pt-[clamp(2.75rem,6vw,7rem)] text-black">
        <div className="grid items-end gap-y-6 md:grid-cols-12 md:gap-x-grid md:gap-y-10">
          <h1 id="studio-title" className={`${pageTitle} text-balance md:col-span-8 md:max-lg:text-[clamp(3.5rem,7.4vw,4.75rem)]`}>
            Architecture in collaboration
          </h1>
          <p className="max-w-[31ch] text-base leading-snug font-normal md:col-span-4 md:col-start-9 md:pb-1 md:text-lg lg:col-span-3 lg:col-start-10">
            Based in Davao City, MXM Design Studio brings architects, engineers and building partners together around the needs of each project.
          </p>

          <figure className="md:col-span-8 md:col-start-5 md:row-start-2">
            <div data-image-reveal="bottom" className="relative aspect-[4/3] overflow-hidden bg-surface sm:aspect-[16/9]">
              <div data-parallax-image="gallery" className="absolute inset-0">
                <Photograph src="/work/toril-interior.webp" alt="Toril Residence interior visualization with a clerestory above the dining room and timber partitions" sizes="(min-width: 768px) 65vw, calc(100vw - 2rem)" eager />
              </div>
            </div>
            <figcaption className="mt-2 text-xs font-normal md:text-sm">Toril Residence · Interior visualization, 2025</figcaption>
          </figure>

          <div className="mt-4 self-start md:col-span-4 md:col-start-1 md:row-start-2 md:mt-0 lg:col-span-3">
            <h2 className="mb-5 text-sm font-medium">Origins in Davao</h2>
            <dl className="grid gap-y-5 text-sm leading-snug font-normal md:text-base">
              <div className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-3">
                <dt className="font-medium tabular-nums">2017</dt>
                <dd>MXM was founded as an architectural design firm for residential and commercial projects.</dd>
              </div>
              <div className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-3">
                <dt className="font-medium tabular-nums">2019</dt>
                <dd>The practice expanded into multidisciplinary building design, bringing in architectural design associates and allied engineering specialists.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="studio-disciplines" className="page-container py-section text-black">
        <div className="grid gap-y-7 md:grid-cols-12 md:gap-x-grid">
          <div className="md:col-span-4">
            <h2 id="studio-disciplines" className="font-display text-section leading-display tracking-display text-black">From plan to building</h2>
            <p className="mt-5 max-w-[34ch] text-base leading-snug font-normal md:text-lg">
              The way people use a building informs its plan. We consider daylight, natural ventilation and solar exposure as we develop the architecture and its systems.
            </p>
          </div>
          <dl className="grid gap-y-6 md:col-span-7 md:col-start-6 md:gap-y-8">
            {disciplines.map(([name, description]) => (
              <div key={name} className="grid gap-y-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-x-grid">
                <dt className="font-display text-[clamp(1.125rem,1.55vw,1.9rem)] leading-tight tracking-tight">{name}</dt>
                <dd className="max-w-[37ch] text-sm leading-snug font-normal md:text-base">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="studio-collaboration" className="page-container pb-section text-black">
        <div className="grid items-start gap-x-grid gap-y-7 md:grid-cols-12">
          <div className="md:col-span-5 md:col-start-8 md:row-start-1 lg:col-span-4 lg:col-start-9">
            <h2 id="studio-collaboration" className="font-display text-section leading-display tracking-display text-black">The people behind the work</h2>
            <p className="mt-5 max-w-[36ch] text-base leading-snug font-normal md:text-lg">
              Architectural designers develop the brief with each client. Allied engineers bring structural and building systems expertise. Partner contractors contribute construction experience, with attention to quality and safety on site.
            </p>
            <p className="mt-4 max-w-[36ch] text-sm leading-snug font-normal md:text-base">
              In 2021, MXM collaborated with architect Salvador Mascardo and SMM Associates on the SPAMAST administration building proposal in Malita, Davao Occidental.
            </p>
            <Link href="/works/spamast-administration-building" className={`${darkPillAction} mt-5`}>
              <PillLabel text="View the SPAMAST proposal" />
            </Link>
          </div>
          <figure className="md:col-span-7 md:col-start-1 md:row-start-1 md:mt-12 lg:col-span-7">
            <div data-image-reveal="right" className="relative aspect-video overflow-hidden bg-surface">
              <Photograph src="/work/spamast-admin-building.webp" alt="SPAMAST administration building proposal with a three-storey glazed facade shaded by vertical fins" sizes="(min-width: 768px) 56vw, calc(100vw - 2rem)" />
            </div>
            <figcaption className="mt-2 text-xs font-normal md:text-sm">SPAMAST Administration Building · Design visualization, 2021</figcaption>
          </figure>
          <figure className="ml-auto w-[86%] md:col-span-4 md:col-start-7 md:row-start-2 md:w-full lg:col-start-8">
            <div className="relative aspect-[591/318] bg-paper md:p-3">
              <div className="relative h-full w-full mix-blend-multiply">
                <Photograph src="/work/spamast-admin-building-plan.webp" alt="SPAMAST floor plan with a large shared room and smaller offices connected by corridors" sizes="(min-width: 768px) 30vw, 82vw" fit="contain" />
              </div>
            </div>
            <figcaption className="mt-2 text-xs font-normal md:text-sm">SPAMAST Administration Building · Floor plan</figcaption>
          </figure>
          <div className="md:col-span-5 md:col-start-1 md:row-start-2">
            <Link href="/practice" className={darkPillAction}>
              <PillLabel text="Read about our practice" />
            </Link>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
