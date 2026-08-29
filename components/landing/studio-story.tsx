"use client";

import RandomLetterSwap from "@/components/ui/m-random-letter-swap-1";
import Carousel, { type CarouselSlide } from "@/components/ui/carousel";
import FlowArt, { FlowSection } from "@/components/ui/story-scroll";

type StudioStoryProps = {
  intro: string;
  primaryImage: string;
  detailImage: string;
  slides: CarouselSlide[];
};

export function StudioStory({ intro, primaryImage, detailImage, slides }: StudioStoryProps) {
  return (
    <FlowArt aria-label="About MXM Design Studio">
      <FlowSection aria-label="Our studio" panelClassName="bg-[#f35b04] text-[#171412]">
        <div data-flow-accent aria-hidden="true" className="absolute -right-8 top-14 h-44 w-44 rounded-full border-[18px] border-[#ffbe0b] sm:h-64 sm:w-64" />
        <div data-flow-accent aria-hidden="true" className="absolute bottom-10 right-[26%] h-16 w-16 rotate-45 bg-[#3a86ff]" />
        <div className="flex items-center justify-between border-b border-[#171412]/50 pb-3 text-[10px] font-[900] uppercase tracking-[0.04em]">
          <span>01 / The studio</span>
          <span>Manila — Philippines</span>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <h2 className="max-w-[760px] text-[clamp(3.2rem,8.5vw,8.5rem)] font-[900] uppercase leading-[0.78] tracking-[-0.09em]">
            Rooms with a point of view.
          </h2>
          <div className="grid grid-cols-[0.7fr_1fr] items-end gap-4">
            <div className="pb-1 text-[13px] leading-[1.6] sm:text-[15px]">{intro}</div>
            <img src={detailImage} alt="MXM interior detail" className="aspect-[0.82/1] w-full object-cover" />
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-5 border-t border-[#171412]/50 pt-4">
          <div className="flex gap-2" aria-label="Material palette">
            <span className="h-5 w-5 rounded-full bg-[#ffbe0b]" />
            <span className="h-5 w-5 rounded-full bg-[#3a86ff]" />
            <span className="h-5 w-5 rounded-full bg-[#171412]" />
          </div>
          <RandomLetterSwap
            label="About Our Studio \u2192"
            href="#projects"
            className="h-[34px] min-w-[176px] rounded-full bg-[#171412] px-4 text-[11px] text-[#f7f7f7]"
            textClassName="text-[#f7f7f7]"
            hoverTextClassName="text-[#f7f7f7]"
            hoverBackgroundColor="#3a86ff"
            letterSpacing="-0.05em"
          />
        </div>
      </FlowSection>

      <FlowSection aria-label="Our approach" panelClassName="bg-[#3a86ff] text-[#f7f2ea]">
        <div data-flow-accent aria-hidden="true" className="absolute -left-10 top-20 h-40 w-40 rounded-full bg-[#ffbe0b] sm:h-56 sm:w-56" />
        <div data-flow-accent aria-hidden="true" className="absolute bottom-12 right-10 h-24 w-24 rounded-full border-[12px] border-[#f35b04]" />
        <div className="flex items-center justify-between border-b border-[#f7f2ea]/40 pb-3 text-[10px] font-[900] uppercase tracking-[0.04em]">
          <span>02 / Our approach</span>
          <span>Since 2017</span>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <img src={primaryImage} alt="MXM residential project" className="aspect-[1/0.8] w-full object-cover lg:aspect-[0.86/1]" />
          <div>
            <p className="mb-5 max-w-[480px] text-[13px] leading-[1.6] text-[#f7f2ea]/78 sm:text-[15px]">
              We bring planning, architecture, interiors and material decisions into one considered conversation.
            </p>
            <h2 className="max-w-[800px] text-[clamp(3.2rem,8.5vw,8.5rem)] font-[900] uppercase leading-[0.78] tracking-[-0.09em]">
              Made to be lived in.
            </h2>
          </div>
        </div>

        <div className="grid gap-4 border-t border-[#f7f2ea]/40 pt-4 text-[11px] leading-[1.45] sm:grid-cols-3 sm:text-[12px]">
          <p><span className="block font-[900] uppercase">01 — Context</span>Spaces that belong to their site.</p>
          <p><span className="block font-[900] uppercase">02 — Material</span>Surfaces selected for how they age.</p>
          <p><span className="block font-[900] uppercase">03 — Atmosphere</span>Light, comfort and feeling in balance.</p>
        </div>
      </FlowSection>

      <FlowSection id="projects" aria-label="Featured works" panelClassName="bg-[#ffbe0b] text-[#171412]">
        <div data-flow-accent aria-hidden="true" className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-[#f35b04] sm:h-56 sm:w-56" />
        <div data-flow-accent aria-hidden="true" className="absolute bottom-16 left-[28%] h-20 w-20 rotate-45 border-[12px] border-[#3a86ff]" />
        <div className="relative z-10 flex items-center justify-between border-b border-[#171412]/50 pb-3 text-[10px] font-[900] uppercase tracking-[0.04em]">
          <span>03 / Featured works</span>
          <span>Selected projects</span>
        </div>

        <div className="relative z-10 py-2">
          <h2 className="text-[clamp(2.7rem,7vw,6.5rem)] font-[900] uppercase leading-[0.8] tracking-[-0.09em]">
            Built with feeling.
          </h2>
        </div>

        <div className="relative z-10">
          <Carousel slides={slides} />
        </div>

        <div className="relative z-10 flex justify-end border-t border-[#171412]/50 pt-4">
          <RandomLetterSwap
            label="View All Projects \u2192"
            href="#projects"
            className="h-[36px] min-w-[200px] rounded-full bg-[#171412] px-4 text-[12px] text-[#f7f7f7]"
            textClassName="text-[#f7f7f7]"
            hoverTextClassName="text-[#f7f7f7]"
            hoverBackgroundColor="#3a86ff"
            letterSpacing="-0.07em"
            scrambleDuration={820}
          />
        </div>
      </FlowSection>
    </FlowArt>
  );
}
