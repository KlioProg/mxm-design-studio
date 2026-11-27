"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Photograph, TextRollover } from "./editorial";
import { usePracticeMotion } from "./practice-motion";
import { disciplines } from "./studio-content";

export function PracticeIndex() {
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const scrollToDiscipline = usePracticeMotion(track, setActive);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = disciplines.length - 1;
    let next: number;

    switch (event.key) {
      case "ArrowDown": next = index === last ? 0 : index + 1; break;
      case "ArrowUp": next = index === 0 ? last : index - 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }

    event.preventDefault();
    tabs.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <div ref={track} className="group/practice [overflow-anchor:none] after:block after:h-(--practice-travel)">
      <div data-practice-stage="" className="sticky top-(--practice-top) flex flex-col justify-center py-14 md:min-h-svh md:py-10">
        <h2 id="practice-title" className="mb-8 text-sm font-normal md:mb-[clamp(2.5rem,6svh,5rem)] md:text-base">Our practice</h2>
        <div className="grid gap-y-7 md:grid-cols-12 md:items-center md:gap-x-grid">
          <div className="min-w-0 md:col-span-5 md:pb-10">
            <div aria-hidden="true" className="grid overflow-hidden font-display text-[clamp(2.65rem,10.5vw,4.75rem)] leading-none font-normal tracking-tight md:text-[clamp(2.75rem,5.6vw,8.5rem)]">
              {disciplines.map((discipline, index) => (
                <span key={discipline.name} data-practice-heading="" data-current={active === index ? "" : undefined}
                  className="invisible col-start-1 row-start-1 flex items-end wrap-break-word pb-[0.12em] data-[current]:visible">
                  {discipline.name === "Architectural Interiors" ? <span>Architectural<br />Interiors</span> : <span>{discipline.name}</span>}
                </span>
              ))}
            </div>
            <div ref={tabs} role="tablist" aria-labelledby="practice-title" aria-orientation="vertical"
              className="mt-5 grid w-fit max-w-full grid-flow-col grid-cols-[repeat(2,minmax(0,max-content))] grid-rows-3 justify-items-start gap-x-grid md:mt-8"
              onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null);
              }}>
              {disciplines.map((discipline, index) => (
                <button key={discipline.name} type="button" role="tab"
                  id={`practice-tab-${index}`} aria-controls={`practice-panel-${index}`}
                  aria-selected={active === index} tabIndex={(focused ?? active) === index ? 0 : -1}
                  onFocus={() => setFocused(index)}
                  onKeyDown={event => moveFocus(event, index)}
                  onClick={() => (scrollToDiscipline.current ?? setActive)(index)}
                  className="group/rollover relative flex min-h-9 max-w-full cursor-pointer items-center text-left text-sm font-normal text-black after:pointer-events-none after:absolute after:bottom-0.5 after:left-0 after:h-0.5 after:w-4 after:origin-left after:scale-x-0 after:bg-current aria-selected:after:scale-x-100 motion-safe:after:transition-transform motion-safe:after:duration-200 motion-safe:after:ease-roll md:min-h-8 md:text-base">
                  <TextRollover text={discipline.name} />
                </button>
              ))}
            </div>
          </div>

          <div className="grid min-w-0 md:col-span-7">
            {disciplines.map((discipline, index) => (
              <div key={discipline.name} id={`practice-panel-${index}`} role="tabpanel" aria-labelledby={`practice-tab-${index}`}
                aria-hidden={active !== index} tabIndex={active === index ? 0 : undefined}
                data-current={active === index ? "" : undefined}
                className="invisible col-start-1 row-start-1 min-w-0 data-[current]:visible group-data-[scrub]/practice:visible focus-visible:outline-2 focus-visible:outline-offset-4">
                <figure style={{ "--practice-image-ratio": discipline.aspectRatio } as CSSProperties}
                  className="[--practice-image-max:55svh] md:[--practice-image-max:clamp(10rem,calc(100svh_-_18rem),64svh)]">
                  <div className="relative aspect-video max-h-(--practice-image-max) w-full overflow-hidden">
                    <div data-practice-image="" className="absolute inset-0 bg-paper">
                      <Photograph src={discipline.image} alt={discipline.alt} sizes="(min-width: 768px) 57vw, calc(100vw - 2rem)" fit="contain" className="object-right-bottom" />
                    </div>
                  </div>
                  <figcaption className="overflow-hidden pt-2 md:ml-auto md:w-[clamp(min(100%,20rem),calc(min(100%*9/16,var(--practice-image-max))*var(--practice-image-ratio)),100%)]">
                    <div data-practice-copy="" className="font-normal">
                      <p className="text-xs md:text-sm">{discipline.project}</p>
                      <p className="mt-2 max-w-[50ch] text-sm leading-snug md:text-base">{discipline.description}</p>
                    </div>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
