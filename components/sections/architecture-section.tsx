import { urlFor } from "@/sanity/lib/image";
import type { SanityImageSource } from "@sanity/image-url";

type ArchitectureSectionData = {
  title?: string;
  subtitle?: string;
  intro?: string;
  ctaLabel?: string;
  heroImage?: SanityImageSource;
  heroLabel?: string;
  heroYear?: string;
  navigation?: string[];
};

type ProjectCardData = {
  _id?: string;
  title?: string;
  location?: string;
  year?: string;
  shortDescription?: string;
  image?: SanityImageSource;
};

type ArchitectureSectionProps = {
  section?: ArchitectureSectionData;
  projects?: ProjectCardData[];
};

const fallbackSection: ArchitectureSectionData = {
  title: "OH Architecture",
  subtitle: "The OH Architecture style is defined by strong, solid forms with subtle elegance, natural balance and enduring appeal.",
  intro: "Featured Project",
  ctaLabel: "Get in touch",
  heroLabel: "Myrtle Pool House",
  heroYear: "2024",
  navigation: ["Works", "Studio", "Process", "Gallery"],
};

const fallbackProjects = [
  {
    _id: "1",
    title: "Smeph repair House",
    location: "Davies",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "2",
    title: "Albiko House",
    location: "Davies",
    year: "2022",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "3",
    title: "Draped House",
    location: "Davies",
    year: "2021",
    image:
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80",
  },
];

export function ArchitectureSection({
  section = fallbackSection,
  projects = fallbackProjects,
}: ArchitectureSectionProps) {
  const heroImage =
    section.heroImage && typeof section.heroImage === "object"
      ? urlFor(section.heroImage).width(1800).fit("crop").url()
      :
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80";

  const navItems = section.navigation ?? fallbackSection.navigation ?? [];

  return (
    <section className="min-h-screen bg-[#d8d0c7] text-[#111111]">
      <div className="mx-auto max-w-[1600px] px-4 pb-10 pt-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 pb-3 text-[10px] font-[700] uppercase tracking-[0.18em] text-[#111111]">
          <div className="text-[2.4rem] font-[700] leading-none tracking-[-0.06em] sm:text-[2.8rem] lg:text-[4rem]">
            {section.title ?? fallbackSection.title}
          </div>

          <nav className="hidden items-center gap-6 text-[10px] tracking-[0.18em] md:flex">
            {navItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </nav>

          <button className="inline-flex items-center gap-2 rounded-full border border-[#111111]/50 bg-[#111111] px-4 py-2 text-[10px] font-[700] uppercase tracking-[0.18em] text-[#f8f8f3]">
            {section.ctaLabel ?? fallbackSection.ctaLabel}
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="relative mt-6 h-[52rem] overflow-hidden bg-[#b5b7b0] shadow-[0_0_0_1px_rgba(17,17,17,0.06)] sm:h-[60rem]">
          <img
            src={heroImage}
            alt={section.title ?? "Featured architecture project"}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.08),rgba(17,17,17,0.20))]" />

          <div className="absolute left-6 top-6 z-10 text-[10px] font-[700] uppercase tracking-[0.18em] text-[#f4f0ea] md:left-8 md:top-8">
            {section.intro ?? fallbackSection.intro}
          </div>

          <div className="absolute left-1/2 top-10 z-10 -translate-x-1/2 text-center text-[10px] font-[700] uppercase tracking-[0.18em] text-[#f4f0ea] md:top-12">
            {section.heroLabel ?? fallbackSection.heroLabel}
          </div>

          <div className="absolute right-8 top-8 z-10 text-[10px] font-[700] uppercase tracking-[0.18em] text-[#f4f0ea]">
            {section.heroYear ?? fallbackSection.heroYear}
          </div>

          <div className="absolute right-8 top-1/2 z-10 -translate-y-1/2 text-[10px] font-[700] uppercase tracking-[0.18em] text-[#f4f0ea]">
            {section.title ?? fallbackSection.title}
          </div>

          <div className="absolute bottom-6 left-6 z-10 max-w-[820px] text-[1.05rem] font-[400] leading-[0.96] tracking-[-0.05em] text-[#f4f0ea] sm:text-[1.3rem] lg:text-[2.4rem]">
            {section.subtitle ?? fallbackSection.subtitle}
          </div>

          <div className="absolute bottom-6 right-6 z-10 text-[10px] font-[700] uppercase tracking-[0.18em] text-[#f4f0ea]">
            {"Scroll down"}
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-[2.4rem] font-[800] uppercase leading-none tracking-[-0.06em] text-[#111111] sm:text-[3rem] lg:text-[4.2rem]">
            Featured Projects
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {(projects ?? fallbackProjects).map((project, index) => {
            const image =
              project.image && typeof project.image === "object"
                ? urlFor(project.image).width(1200).fit("crop").url()
                : typeof project.image === "string"
                  ? project.image
                  : fallbackProjects[index % fallbackProjects.length].image;

            return (
              <article key={project._id ?? project.title ?? index} className="group">
                <div className="overflow-hidden bg-[#d9d1c8] shadow-[0_0_0_1px_rgba(17,17,17,0.05)]">
                  <img
                    src={image}
                    alt={project.title ?? "Architecture project"}
                    className="h-[360px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-[420px]"
                  />
                </div>

                <div className="mt-3 flex items-end justify-between gap-4 border-b border-[#111111]/10 pb-2">
                  <div>
                    <div className="text-[0.72rem] font-[700] uppercase tracking-[0.18em] text-[#111111]/75">
                      {project.location ?? "Davies"}
                    </div>
                    <div className="mt-1 text-[1.05rem] font-[700] uppercase tracking-[-0.05em] text-[#111111]">
                      {project.title ?? "Project"}
                    </div>
                  </div>

                  <div className="text-[0.7rem] font-[600] uppercase tracking-[0.2em] text-[#111111]/65">
                    {project.year ?? "2024"}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
