import { Arrow, Photograph, TextRollover } from "./editorial";
import { photos, studio } from "./studio-content";

const titleLines = ["Architecture is at the", "heart of everything we do."];

export function HeroEntrance({ title, subtitle, image }: { title: string; subtitle?: string; image: string }) {
  const lines = title.trim() === studio.title ? titleLines : [title];

  return (
    <section aria-labelledby="hero-title" className="page-container">
      <div className="grid min-h-[65svh] grid-rows-[1fr_auto] gap-y-8 pt-12 pb-3 md:min-h-[calc(100svh-3.5rem)] md:pt-0">
        <h1 id="hero-title" aria-label={title} className="self-center font-display text-[clamp(2.25rem,11.5vw,2.75rem)] leading-[0.99] font-normal tracking-display max-sm:text-balance sm:text-[clamp(2.75rem,7.6vw,10rem)] sm:tracking-tight">
          {lines.map((line, index) => (
            <span key={line} className="block overflow-clip pb-[0.12em] -mb-[0.12em]">
              <span data-hero-line="" className="block wrap-break-word">{line}{index < lines.length - 1 && " "}</span>
            </span>
          ))}
        </h1>
        <div className="flex items-end justify-end gap-4">
          {subtitle && <p className="mr-auto max-w-sm text-sm tracking-tight md:text-base">{subtitle}</p>}
          <a href="#projects" className="group/rollover inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold tracking-tight md:text-lg">
            <TextRollover text="View" /><Arrow direction="down" />
          </a>
        </div>
      </div>
      <div className="grid grid-cols-10 items-end gap-y-5">
        <div data-hero-image="" className="relative col-span-10 aspect-[5/4] overflow-hidden bg-surface sm:col-span-6">
          <div data-parallax-image="" className="absolute inset-0">
            <Photograph src={image} alt={image === photos.exterior ? "Toril Residence exterior with broad eaves and timber soffits" : "Featured architecture from MXM Design Studio"} sizes="(min-width: 640px) 60vw, 100vw" eager />
          </div>
        </div>
        <div data-hero-image="" className="relative col-span-5 col-start-6 aspect-[5/6] overflow-hidden bg-surface sm:col-span-3 sm:col-start-8">
          <Photograph src={photos.dining} alt="Toril Residence kitchen and dining area lit by high windows" sizes="(min-width: 640px) 30vw, 50vw" />
        </div>
      </div>
    </section>
  );
}
