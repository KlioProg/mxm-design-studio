import Link from "next/link";
import { Arrow, darkPillAction, interactivePhoto, photoCorners, Photograph, PillLabel, sectionOffset, TextRollover } from "./editorial";
import { projectHref, type Project } from "./studio-content";
import { ProjectImageTransition } from "@/components/site/route-transition";

type Composition = {
  position: string;
  frame: string;
  sizes: string;
  reveal?: string;
  parallax?: boolean;
  showYear?: boolean;
  crop?: string;
};

const compositions: Composition[] = [
  { position: "col-[1/span_76] row-start-1", frame: "aspect-[8/5]", sizes: "75vw", reveal: "bottom", parallax: true, showYear: true },
  { position: "col-[65/span_36] row-start-2 mt-[clamp(1.5rem,7.8vw,9rem)]", frame: "aspect-[3/4]", sizes: "85vw" },
  { position: "col-[1/span_43] row-start-3 mt-[clamp(1.25rem,4vw,5rem)]", frame: "aspect-[3/4]", sizes: "100vw", crop: "object-right" },
  { position: "col-span-full row-start-4 mt-[clamp(1.5rem,8vw,10rem)] w-[85%] justify-self-center", frame: "aspect-video", sizes: "83vw", reveal: "left", parallax: true, showYear: true },
  { position: "col-[1/span_52] row-start-5 mt-[clamp(2rem,9.5vw,12rem)]", frame: "aspect-[4/3]", sizes: "51vw" },
  { position: "col-[55/span_46] row-start-5 mt-[clamp(3rem,16.8vw,21rem)]", frame: "aspect-[3/4]", sizes: "45vw" },
  { position: "col-[29/span_72] row-start-6 mt-[clamp(1.5rem,8.4vw,10rem)]", frame: "aspect-[8/5]", sizes: "70vw", reveal: "right" },
];

const archiveCompositions: Composition[] = [
  { position: "col-[1/span_65] mt-[clamp(2rem,8vw,10rem)]", frame: "aspect-[8/5]", sizes: "64vw", showYear: true },
  { position: "col-[58/span_43] mt-[clamp(2rem,8vw,10rem)]", frame: "aspect-[5/4]", sizes: "54vw", parallax: true, showYear: true },
  { position: "col-[14/span_74] mt-[clamp(2rem,8vw,10rem)]", frame: "aspect-video", sizes: "72vw", showYear: true },
];

export function ProjectFigures({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-[repeat(100,minmax(0,1fr))] items-start">
      {projects.map((work, index) => {
        const { position, frame, sizes, reveal, parallax, showYear, crop } = compositions[index] ?? archiveCompositions[(index - compositions.length) % archiveCompositions.length];
        const image = (
          <span data-flip-id={work._id} className={`relative block bg-surface group-focus-visible/rollover:before:opacity-0 group-focus-visible/rollover:after:opacity-0 ${photoCorners} ${frame}`}>
            <span data-image-reveal={reveal} className="absolute inset-0 block overflow-hidden">
              <span data-parallax-image={parallax ? "gallery" : undefined} className="absolute inset-0">
                {work.image && <Photograph src={work.image} alt="" sizes={sizes} className={`${interactivePhoto} ${crop ?? ""}`} />}
              </span>
            </span>
          </span>
        );
        return (
          <Link key={work._id} href={projectHref(work)} className={`group/rollover block min-w-0 text-left ${position}`} aria-label={`View ${work.title}`}>
            <ProjectImageTransition id={work._id}>{image}</ProjectImageTransition>
            <span className={`mt-1.5 flex items-baseline gap-x-1.5 text-caption leading-tight font-normal md:mt-2 md:text-sm ${showYear ? "justify-between" : ""}`}>
              <TextRollover text={work.title} />
              <span className="inline-flex shrink-0 items-baseline gap-1">
                {showYear && <span>{work.year}</span>}
                <span className="motion-safe:transition-transform motion-safe:ease-roll motion-safe:engaged:translate-x-0.5 motion-safe:engaged:-translate-y-0.5"><Arrow /></span>
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
export function ProjectGallery({ featuredProjects, title }: { featuredProjects: Project[]; title: string }) {
  return (
    <section id="projects" aria-labelledby="projects-title" className={`page-container ${sectionOffset} pt-[clamp(5rem,12vw,14rem)] pb-[clamp(2.5rem,6vw,7rem)] text-black`}>
      <header className="mb-[clamp(1.5rem,6.5vw,8rem)] flex items-baseline justify-between gap-4 text-caption font-normal md:text-sm">
        <h2 id="projects-title">{title}</h2>
        <span>(2020 — 2025)</span>
      </header>
      <ProjectFigures projects={featuredProjects} />
      <Link href="/works" className={`${darkPillAction} mt-[clamp(2.5rem,5.5vw,6rem)]`}>
        <PillLabel text="View all works" />
      </Link>
    </section>
  );
}
