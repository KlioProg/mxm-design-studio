"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import RandomLetterSwap from "@/components/ui/m-random-letter-swap-1";

type HeroParallaxProps = {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
};

export function HeroParallax({ title, subtitle, image, imageAlt }: HeroParallaxProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !imageRef.current) return;

      gsap.to(imageRef.current, {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="relative bg-[#F9F9F9]">
      <div className="sticky top-9 z-0 flex min-h-[400px] flex-col justify-between pb-4 pt-2 sm:min-h-[420px] lg:min-h-[440px]">
        <div className="px-4 pt-4 sm:px-5 lg:px-7">
          <h1 className="m-0 max-w-[1260px] text-[2.8rem] font-[700] uppercase leading-[0.8] tracking-[-0.06em] text-[#111111] sm:text-[5.4rem] md:text-[7.2rem] lg:text-[10rem]">
            {title}
          </h1>
        </div>

        <div className="flex items-end justify-between gap-4 px-4 pb-1 sm:px-5 lg:px-7">
          <RandomLetterSwap
            label="Scroll \u2193"
            href="#info"
            className="h-[34px] min-w-[112px] rounded-full bg-[#111111] px-4 text-[11px] text-[#f7f7f7]"
            textClassName="text-[#f7f7f7]"
            hoverTextClassName="text-[#f7f7f7]"
            hoverBackgroundColor="#3a86ff"
            letterSpacing="-0.06em"
            scrambleDuration={760}
          />
          <div className="flex max-w-[280px] items-start gap-3 text-[11px] leading-[1.5] text-[#444444]">
            <span className="mt-1 block h-10 w-px bg-[#111111]" aria-hidden="true" />
            <p>
              <span className="block font-[650] uppercase tracking-[0.12em] text-[#111111]">Since 2017,</span>
              <span className="mt-1 block font-[650]">{subtitle}</span>
            </p>
          </div>
        </div>
      </div>

      <div ref={imageRef} className="relative z-10 -mt-1 overflow-hidden border-y border-[#111111]/50 bg-[#f35b04]">
        <img src={image} alt={imageAlt} className="h-[380px] w-full object-cover sm:h-[452px] md:h-[560px] lg:h-[700px]" />
      </div>
    </section>
  );
}
