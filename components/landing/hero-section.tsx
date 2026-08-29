import RandomLetterSwap from "@/components/ui/m-random-letter-swap-1";
import Carousel, { type CarouselSlide } from "@/components/ui/carousel";
import { HeroParallax } from "@/components/landing/hero-parallax";
import { StudioStory } from "@/components/landing/studio-story";
import { urlFor } from "@/sanity/lib/image";

type StudioProfileType = {
  name?: string;
  tagline?: string;
  intro?: string;
  featuredProjectsLabel?: string;
  heroImage?: { _type?: string; asset?: { _ref?: string } } | string;
  heroTitle?: string;
  heroSubtitle?: string;
};

type ProjectCardType = {
  _id?: string;
  title?: string;
  slug?: { current?: string };
  location?: string;
  year?: number | string;
  shortDescription?: string;
  image?: { _type?: string; asset?: { _ref?: string } } | string;
  featuredOrder?: number;
};

const defaultProfile: StudioProfileType = {
  name: "MXM DESIGN STUDIO",
  tagline: "Architecture is the art of intent",
  intro:
    "MXM is a multidisciplinary studio uniting architecture, planning, interiors, and landscape design with a quiet, material-first approach.",
  featuredProjectsLabel: "Featured Projects",
  heroTitle: "Architecture is the art of intent",
  heroSubtitle:
    "We design spaces that feel grounded, considered, and deeply lived in.",
  heroImage:
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80",
};

const defaultProjects: ProjectCardType[] = [
  {
    _id: "1",
    title: "Smeph repair House",
    location: "Davies",
    year: 2024,
    shortDescription: "A warm, tactile family home shaped by light and quiet material rhythm.",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "2",
    title: "Albiko House",
    location: "Davies",
    year: 2022,
    shortDescription: "A layered, contemporary residence rooted in clarity and proportion.",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "3",
    title: "Draped House",
    location: "Davies",
    year: 2021,
    shortDescription: "A restrained material palette that lets atmosphere carry the story.",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "4",
    title: "Courtyard House",
    location: "Manila",
    year: 2023,
    shortDescription: "A garden-focused home where the rooms gather around light and shade.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "5",
    title: "Field House",
    location: "Batangas",
    year: 2020,
    shortDescription: "A quiet retreat that makes room for the landscape to lead.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
];

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Studio", href: "#info" },
  { label: "Start a Project", href: "#start-project", highlight: true },
];

function TopNav() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between gap-4 bg-[#d5ff18] px-4 py-0 sm:px-5 lg:px-7">
      <div className="text-[16px] font-[900] uppercase tracking-[-0.08em] text-[#111111] sm:text-[12px]">
        <span className="text-[16px] tracking-[-0.08em]">MXM DESIGN STUDIO</span>
      </div>

      <div className="hidden h-full items-center gap-[12px] text-[16px] font-[900] uppercase tracking-[-0.12em] text-black md:flex">
        {navItems.map((item) => (
          <RandomLetterSwap
            key={item.label}
            label={item.label}
            href={item.href}
            highlight={item.highlight}
            letterSpacing="-0.08em"
            hoverTextClassName="!text-black"
            hoverBackgroundColor="#B1F90B"
          />
        ))}
      </div>
    </nav>
  );
}

function HeroHeadline({ title }: { title?: string }) {
  return (
    <div className="px-4 pt-4 sm:px-5 lg:px-7">
      <h1 className="m-0 max-w-[1260px] text-[0.12rem] font-[700] uppercase leading-[0.8] tracking-[-0.04em] text-[#111111] sm:text-[5.4rem] md:text-[7.2rem] lg:text-[10rem]">
        {title || defaultProfile.heroTitle}
      </h1>
    </div>
  );
}

function ScrollCue() {
  return (
    <RandomLetterSwap
      label="Scroll \u2193"
      href="#info"
      className="h-[34px] min-w-[112px] rounded-full bg-[#111111] px-4 text-[11px] text-[#f7f7f7]"
      textClassName="text-[#f7f7f7]"
      hoverTextClassName="text-[#f7f7f7]"
      hoverBackgroundColor="#242424"
      letterSpacing="-0.06em"
      scrambleDuration={760}
    />
  );
  /*
  return (
    <div className="inline-flex items-center rounded-full px-2 py-1 text-[10px] font-[650] uppercase tracking-[0.12em] text-[#111111] transition-all duration-200 hover:bg-[#B1F90B]">
      <span aria-hidden="true">Scroll</span>
      <span className="ml-2" aria-hidden="true">
        →
      </span>
    </div>
  );
}

  */
}

function HeroNote({ subtitle }: { subtitle?: string }) {
  return (
    <div className="flex max-w-[280px] items-start gap-3 text-[11px] leading-[1.5] text-[#444444]">
      <span className="mt-1 block h-10 w-px bg-[#111111]" aria-hidden="true" />
      <p>
        <span className="block font-[650] uppercase tracking-[0.12em] text-[#111111]">
          Since 2017,
        </span>
        <span className="mt-1 block font-[650]">
          {subtitle || defaultProfile.heroSubtitle}
        </span>
      </p>
    </div>
  );
}

function getSanityImageUrl(image: unknown): string {
  if (!image) return "";

  if (typeof image === "string") return image;

  if (typeof image === "object" && image !== null && "asset" in image) {
    const asset = (image as { asset?: { _ref?: string } }).asset;
    if (asset && typeof asset._ref === "string") {
      return urlFor(image as never).width(1800).fit("crop").url();
    }
  }

  return "";
}

export function HeroSection({
  profile,
  projects,
}: {
  profile?: StudioProfileType | null;
  projects?: ProjectCardType[] | null;
}) {
  const safeProfile = profile ?? defaultProfile;
  const safeProjects = projects && projects.length > 0 ? projects : defaultProjects;
  const heroImage =
    getSanityImageUrl(safeProfile.heroImage) || getSanityImageUrl(defaultProfile.heroImage);
  const carouselProjects =
    safeProjects.length >= 4
      ? safeProjects
      : [...safeProjects, ...defaultProjects.slice(safeProjects.length, 5)];
  const carouselSlides: CarouselSlide[] = carouselProjects.map((project, index) => ({
    id: project._id || project.slug?.current || `project-${index}`,
    title: project.title || "Project",
    location: project.location || "Davies",
    year: project.year || 2024,
    src:
      getSanityImageUrl(project.image) ||
      getSanityImageUrl(defaultProjects[index % defaultProjects.length].image),
    alt: project.title || "Architecture project",
  }));

  return (
    <main className="min-h-screen bg-[#F9F9F9] px-0 py-0 text-[#111111]">
      <div className="mx-auto max-w-[100vw] overflow-hidden bg-[#F9F9F9]">
        <TopNav />

        <HeroParallax
          title={safeProfile.heroTitle || defaultProfile.heroTitle || ""}
          subtitle={safeProfile.heroSubtitle || defaultProfile.heroSubtitle || ""}
          image={heroImage}
          imageAlt={safeProfile.name || "Architecture project"}
        />

        <section id="info">
          <StudioStory
            intro={safeProfile.intro || defaultProfile.intro || ""}
            primaryImage={getSanityImageUrl(safeProjects[0]?.image) || getSanityImageUrl(defaultProjects[0].image)}
            detailImage={getSanityImageUrl(safeProjects[2]?.image) || getSanityImageUrl(defaultProjects[2].image)}
            slides={carouselSlides}
          />
        </section>

        <section id="legacy-info" className="hidden">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.48fr)_minmax(290px,0.72fr)] lg:gap-[clamp(3rem,8vw,9rem)]">
            <figure className="m-0 overflow-hidden bg-[#e7e1da]">
              <img
                src={getSanityImageUrl(safeProjects[0]?.image) || getSanityImageUrl(defaultProjects[0].image)}
                alt={safeProjects[0]?.title || "Featured project"}
                className="aspect-[1/1.07] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.015]"
              />
            </figure>

            <div className="flex flex-col gap-7 pt-0 lg:pt-[2%]">
              <div className="overflow-hidden bg-[#e7e1da]">
                <img
                  src={getSanityImageUrl(safeProjects[2]?.image) || getSanityImageUrl(defaultProjects[2].image)}
                  alt={safeProjects[2]?.title || "Studio detail"}
                  className="aspect-[1.03/1] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.015]"
                />
              </div>

              <div className="max-w-[390px]">
                <p className="text-[12px] font-[900] uppercase tracking-[-0.04em] text-[#111111]">United by craft</p>
                <p className="mt-4 text-[14px] leading-[1.65] text-[#333333] sm:text-[15px]">
                  {safeProfile.intro || defaultProfile.intro}
                </p>
                <div className="mt-6">
                  <RandomLetterSwap
                    label="ABOUT OUR STUDIO  →"
                    href="#info"
                    className="h-[42px] min-w-[230px] rounded-full bg-[#111111] px-5 text-[14px] text-[#f7f7f7] sm:h-[48px] sm:min-w-[264px] sm:text-[16px]"
                    textClassName="text-[#f7f7f7]"
                    hoverTextClassName="text-[#f7f7f7]"
                    hoverBackgroundColor="#242424"
                    letterSpacing="-0.06em"
                    scrambleDuration={760}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="legacy-projects" className="hidden">
          <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
            <h2 className="text-[2.35rem] font-[900] uppercase leading-[0.9] tracking-[-0.075em] text-[#111111] sm:text-[3.6rem] lg:text-[4.8rem]">
              {safeProfile.featuredProjectsLabel || defaultProfile.featuredProjectsLabel}
            </h2>
          </div>

          <Carousel slides={carouselSlides} />

          <div className="mt-7 flex justify-end">
            <RandomLetterSwap
              label="VIEW ALL PROJECTS →"
              href="#projects"
              className="h-[36px] min-w-[200px] rounded-full bg-[#111111] px-4 text-[12px] text-[#f7f7f7]"
              textClassName="text-[#f7f7f7]"
              hoverTextClassName="text-[#f7f7f7]"
              hoverBackgroundColor="#242424"
              letterSpacing="-0.07em"
              scrambleDuration={820}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
