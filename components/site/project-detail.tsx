import Link from "next/link";
import { Arrow, darkPillAction, photoCorners, Photograph, TextRollover } from "@/components/landing/editorial";
import { photos, projectHref, type Project } from "@/components/landing/studio-content";
import { ProjectImageTransition } from "./route-transition";
import { SamalInterlude } from "./samal-interlude";
import { pageTitle, SitePage } from "./site-page";

const detailMedia: Record<string, { src: string; alt: string; caption: string; drawing?: boolean; aspect?: string }> = {
  "orange-groove-residence": {
    src: "/work/orange-groove-facade.webp",
    alt: "Closer visualization of the residence showing stone cladding, window proportions and roof overhang",
    caption: "Façade and material study",
    aspect: "aspect-[7/5]",
  },
  "mintal-apartment": {
    src: "/work/mintal-apartment-model.webp",
    alt: "Isometric study of the apartment and commercial building",
    caption: "Massing study",
    drawing: true,
    aspect: "aspect-[3/2]",
  },
  "inland-resort": {
    src: "/work/inland-resort-pavilion.webp",
    alt: "Visualization of a resort pavilion with a layered roof and sheltered entry",
    caption: "Pavilion exterior visualization",
  },
  "cotabato-commercial": {
    src: "/work/cotabato-commercial-plan.webp",
    alt: "Ground-floor plan showing the retail spaces, adjacent parking and structural grid",
    caption: "Ground-floor plan",
    drawing: true,
  },
  "toril-residence": {
    src: photos.exterior,
    alt: "Toril Residence exterior visualization showing the timber soffits and broad, sloping roof",
    caption: "Exterior visualization",
  },
  "cotabato-housing": {
    src: "/work/cotabato-housing-plan.webp",
    alt: "Cotabato housing site plan showing residential blocks and their street network",
    caption: "Proposed site plan",
    drawing: true,
    aspect: "aspect-video",
  },
  "cor-jesu-graduate-school": {
    src: "/work/cor-jesu-graduate-school-study.webp",
    alt: "Exploded three-dimensional study showing the organization of the graduate school complex",
    caption: "Architectural assembly study",
    drawing: true,
    aspect: "aspect-[3/2]",
  },
  "spamast-administration-building": {
    src: "/work/spamast-admin-building-plan.webp",
    alt: "SPAMAST floor plan with a large shared room and smaller offices connected by corridors",
    caption: "Administration building floor plan",
    drawing: true,
  },
};

function SamalStudy() {
  return (
    <section aria-labelledby="samal-study-title" className="page-container pt-section">
      <div className="mb-[clamp(3.5rem,10vw,10rem)] grid items-end gap-6 md:grid-cols-12 md:gap-x-grid">
        <h2 id="samal-study-title" className="font-display text-section leading-[1.02] font-normal tracking-tight md:col-span-7">
          Set into<br />the hilltop.
        </h2>
        <p className="max-w-[44ch] text-base leading-snug font-normal md:col-span-5 md:text-lg">
          The single-storey house is set into a graded hilltop in the Island Garden City of Samal. Its low profile and open plan frame views of the surrounding islands. Deep eaves shelter the outdoor deck, and continuous windows open the interior to the landscape and natural ventilation.
        </p>
      </div>
      <div data-architecture-narrative="">
        <SamalInterlude />
      </div>
      <div className="mt-section grid grid-cols-12 items-start gap-x-grid gap-y-10">
        <figure className="col-span-9 col-start-1 md:col-span-4 md:col-start-2">
          <div className="relative aspect-square">
            <Photograph src="/work/samal-ground-floor-study.webp" alt="Samal main house plan showing the living, dining and service spaces within the single-storey building" sizes="(min-width: 768px) 33vw, 75vw" fit="contain" className="mix-blend-multiply" />
          </div>
          <figcaption className="mt-2 text-sm font-normal">Main house plan</figcaption>
        </figure>
        <figure className="col-span-11 col-start-2 md:col-span-6 md:col-start-7 md:mt-[clamp(2rem,8vw,10rem)]">
          <div className="relative aspect-[7/5] overflow-hidden bg-surface">
            <Photograph src="/work/samal-dining-pavilion.webp" alt="Visualization looking along the dining area toward the outdoor deck" sizes="(min-width: 768px) 50vw, 90vw" />
          </div>
          <figcaption className="mt-3 max-w-[40ch] text-sm leading-snug font-normal md:text-base">
            The open dining area continues along the shaded veranda toward the deck.
          </figcaption>
        </figure>
      </div>
      <figure className="mt-section w-[78%] md:w-[60%]">
        <div data-image-reveal="bottom" className="relative aspect-[8/5] overflow-hidden bg-surface">
          <Photograph src="/work/samal-interior.webp" alt="Samal bedroom visualization with timber surfaces, shaded glazing and daylight across the floor" sizes="(min-width: 768px) 59vw, 76vw" />
        </div>
        <figcaption className="mt-3 max-w-[35ch] text-sm leading-snug font-normal md:text-base">
          The bedroom perspective studies daylight across timber and the connection to plants outside.
        </figcaption>
      </figure>
    </section>
  );
}

export function ProjectDetail({ project, previous, next }: { project: Project; previous?: Project; next?: Project }) {
  const media = detailMedia[project._id];
  const samal = project._id === "samal-rest-house";
  const portrait = project._id === "agdao-residence";
  const details = [
    ["Location", project.location],
    ["Year", project.year],
    ["Typology", project.category],
    ["Portfolio status", project.status],
    ["Role", project.role],
    ["Collaborators", project.collaborators],
  ].filter(([, value]) => value);

  return (
    <SitePage current="works">
      <article className="text-black">
        <header className="page-container flex min-h-[47svh] flex-col justify-center gap-7 pt-[clamp(2.5rem,6vw,6rem)] pb-[clamp(2.5rem,6vw,7rem)] md:gap-10">
          <Link href="/works" className={darkPillAction}><TextRollover text="← All works" /></Link>
          <h1 className={`${pageTitle} max-w-[17ch] text-balance wrap-break-word`}>{project.title}</h1>
        </header>
        {project.image && (
          <figure className="page-container">
            <ProjectImageTransition id={project._id}>
              <div className={`relative ml-auto bg-surface ${photoCorners} ${portrait ? "aspect-[3/4] w-[76%] md:w-[45%]" : "aspect-[8/5] w-[92%] md:w-[78%]"}`}>
                <Photograph src={project.image} alt={project.alt ?? project.title} sizes={portrait ? "(min-width: 768px) 44vw, 73vw" : "(min-width: 768px) 76vw, 89vw"} eager />
              </div>
            </ProjectImageTransition>
          </figure>
        )}
        {(project.shortDescription || details.length > 0) && (
          <div className="page-container mt-[clamp(2rem,6vw,6rem)] grid items-start gap-8 md:grid-cols-12 md:gap-x-grid">
            {project.shortDescription && <p className="max-w-[32ch] font-display text-[clamp(1.5rem,3.1vw,3.5rem)] leading-[1.12] font-normal tracking-tight md:col-span-6">{project.shortDescription}</p>}
            {details.length > 0 && (
              <dl className="grid max-w-prose grid-cols-[minmax(6rem,0.7fr)_1fr] gap-x-4 gap-y-2 text-sm leading-snug font-normal md:col-span-5 md:col-start-8 md:text-base">
                {details.map(([term, value]) => <div key={term} className="contents"><dt className="font-medium">{term}</dt><dd>{value}</dd></div>)}
              </dl>
            )}
          </div>
        )}
        {samal && <SamalStudy />}
        {media && (
          <figure className="page-container mt-section">
            <div data-image-reveal="left" className={`relative overflow-hidden ${media.aspect ?? (media.drawing ? "aspect-square" : "aspect-[8/5]")} ${media.drawing ? "w-[82%] md:w-[48%]" : "w-[86%] md:w-[65%]"}`}>
              <Photograph src={media.src} alt={media.alt} sizes={media.drawing ? "(min-width: 768px) 47vw, 80vw" : "(min-width: 768px) 64vw, 83vw"} fit={media.drawing ? "contain" : "cover"} className={media.drawing ? "mix-blend-multiply" : ""} />
            </div>
            <figcaption className="mt-2 text-sm font-normal">{media.caption}</figcaption>
          </figure>
        )}
        {(previous || next) && (
          <nav aria-label="Related works" className="page-container mt-section grid grid-cols-2 gap-x-grid gap-y-4 pb-[clamp(2.5rem,6vw,6rem)] text-sm font-normal md:text-base">
            {previous && (
              <Link href={projectHref(previous)} className="group/rollover col-start-1 inline-flex min-h-11 items-center gap-2">
                <span aria-hidden="true">←</span><TextRollover text={previous.title} />
              </Link>
            )}
            {next && (
              <Link href={projectHref(next)} className="group/rollover col-start-2 inline-flex min-h-11 items-center justify-end gap-2 text-right">
                <TextRollover text={next.title} /><Arrow direction="right" />
              </Link>
            )}
          </nav>
        )}
      </article>
    </SitePage>
  );
}
