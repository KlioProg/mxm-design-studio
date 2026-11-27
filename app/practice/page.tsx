import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, darkPillAction, Photograph, PillLabel, TextRollover } from "@/components/landing/editorial";
import { ArchitecturalOpening } from "@/components/site/architectural-opening";
import { practiceResearch } from "@/components/site/practice-content";
import { pageTitle, SitePage } from "@/components/site/site-page";

export const metadata: Metadata = {
  title: "Practice | MXM Design Studio",
  description: "Explore the architectural education, practical experience and research behind the work of MXM Design Studio in Davao City.",
};

const sectionHeading = "font-display text-section leading-[0.98] font-normal tracking-tight";
const caption = "mt-2.5 text-xs leading-snug md:text-sm";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black";

export default function PracticePage() {
  return (
    <SitePage current="practice">
      <div className="page-container text-black">
        <section aria-labelledby="practice-title" className="pt-[clamp(1.65rem,4.2vw,4.5rem)]">
          <h1 id="practice-title" className={pageTitle}>
            <span className="block md:inline">Architecture</span>{" "}
            begins <br className="hidden md:block" />
            with <span className="block md:inline">observation.</span>
          </h1>

          <figure className="mt-7 grid grid-cols-12 items-end gap-x-grid md:mt-[clamp(2.5rem,4.6vw,5rem)]">
            <div className="relative col-span-full aspect-[5/4] overflow-hidden bg-surface sm:aspect-[8/5] md:col-span-9 md:col-start-4 md:row-start-1 md:aspect-[1.86]">
              <div data-parallax-image="" className="absolute inset-0">
                <Photograph
                  src="/work/samal-dining-pavilion.webp"
                  alt="Samal Rest House dining area under a timber-lined ceiling, open along one side to the garden"
                  sizes="(min-width: 768px) 72vw, 93vw"
                  eager
                />
              </div>
            </div>
            <figcaption className={`${caption} col-span-full md:col-span-3 md:col-start-1 md:row-start-1`}>
              Samal Rest House<br />
              Dining pavilion, design visualization
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="formation-title" className="grid grid-cols-12 items-start gap-x-grid gap-y-9 pt-[clamp(4.75rem,11vw,12rem)]">
          <div className="col-span-full md:col-span-6 md:col-start-7 md:row-start-1 lg:col-span-5 lg:col-start-8">
            <h2 id="formation-title" className={`${sectionHeading} max-w-[13ch]`}>
              From buildings to the city.
            </h2>
            <p className="mt-6 max-w-[46ch] text-base leading-snug md:mt-8 md:text-lg">
              The MXM portfolio records that co-founder Karl Wendell C. Magno earned a BS in Architecture at Ateneo de Davao University in 2014. He went on to pursue diploma and master’s studies in urban planning at the University of the Philippines Mindanao.
            </p>
            <p className="mt-4 max-w-[46ch] text-base leading-snug md:text-lg">
              His professional experience spans architectural design, public infrastructure, project management and private practice. Together, those fields bring different scales of attention to a building, from how rooms handle light and air to the streets and services that connect a building to the city.
            </p>
          </div>

          <figure className="col-span-11 col-start-2 md:col-span-6 md:col-start-1 md:row-start-1 md:mt-[clamp(2.25rem,6vw,6rem)]">
            <div className="relative aspect-[1200/1109] mix-blend-multiply">
              <Photograph
                src="/work/samal-ground-floor-study.webp"
                alt="Samal Rest House ground-floor plan showing the open living, dining and kitchen area beside the bedrooms"
                sizes="(min-width: 768px) 49vw, 82vw"
                fit="contain"
              />
            </div>
            <figcaption className={caption}>Samal Rest House, ground-floor drawing</figcaption>
          </figure>
        </section>

        {practiceResearch.length > 0 && (
          <section aria-labelledby="research-title" className="grid grid-cols-12 items-start gap-x-grid gap-y-9 pt-[clamp(5rem,12vw,13rem)]">
            <div className="col-span-full md:col-span-4 md:col-start-2">
              <h2 id="research-title" className={`${sectionHeading} max-w-[11ch]`}>
                The spaces between.
              </h2>
              <p className="mt-5 max-w-[30ch] text-base leading-snug md:text-lg">
                Two studies look at what underused spaces could contribute to public life in Davao City.
              </p>
            </div>
            <div className="col-span-full grid gap-10 md:col-span-6 md:col-start-7 md:gap-12">
              {practiceResearch.map((entry) => (
                <article key={entry.href} className="grid min-w-0 grid-cols-[3.1rem_minmax(0,1fr)] items-start gap-x-4 md:gap-x-6">
                  <time dateTime={String(entry.year)} className="pt-1 text-sm tabular-nums">{entry.year}</time>
                  <div>
                    <h3 className="font-display text-[clamp(1.25rem,2.5vw,2.6rem)] leading-[1.09] font-normal tracking-tight">
                      <a href={entry.href} className={`group/rollover inline-flex items-start gap-2 ${focus}`}>
                        <TextRollover text={entry.title} /><Arrow />
                      </a>
                    </h3>
                    <p className="mt-3 text-xs leading-snug md:text-sm">{entry.authors}<br />{entry.source}</p>
                    <p className="mt-3 max-w-[48ch] text-sm leading-snug md:text-base">{entry.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="samal-study-title" className="grid grid-cols-12 items-end gap-x-grid gap-y-7 py-[clamp(5rem,12vw,13rem)]">
          <figure className="col-span-full md:col-span-7">
            <ArchitecturalOpening
              src="/work/samal-featured.webp"
              alt="The Samal Rest House opens onto a shaded veranda above stepped lawns"
              sizes="(min-width: 768px) 57vw, 93vw"
              className="aspect-[5/4] bg-surface sm:aspect-[8/5]"
              origin="left"
            />
            <figcaption className={caption}>Samal Rest House, garden elevation visualization</figcaption>
          </figure>
          <div className="col-span-full md:col-span-4 md:col-start-9 md:pb-8">
            <h2 id="samal-study-title" className={`${sectionHeading} max-w-[11ch]`}>A house on a hill.</h2>
            <p className="mt-5 max-w-[35ch] text-base leading-snug indent-8 md:text-lg">
              The open plan of the Samal Rest House frames views from the hilltop. Deep eaves shade the veranda, and openings along the living spaces let air move through the house.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/works/samal-rest-house" className={`${darkPillAction} ${focus}`}>
                <PillLabel text="Explore Samal Rest House" />
              </Link>
              <Link href="/studio" className={`${darkPillAction} ${focus}`}>
                <PillLabel text="Meet the studio" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </SitePage>
  );
}
