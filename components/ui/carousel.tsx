"use client";

import { useRef } from "react";
import type { PointerEvent, WheelEvent } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

export type CarouselSlide = {
  id: string;
  title: string;
  location: string;
  year: string | number;
  src: string;
  alt: string;
};

type CarouselProps = {
  slides: CarouselSlide[];
};

export default function Carousel({ slides }: CarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0 });

  useGSAP(
    () => {
      if (!carouselRef.current) return;
      const cards = carouselRef.current.querySelectorAll("[data-carousel-card]");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 36, rotate: 1.5 },
        {
          opacity: 1,
          y: 0,
          rotate: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: carouselRef.current, start: "top 82%", once: true },
        },
      );
    },
    { scope: carouselRef, dependencies: [slides.length] },
  );

  function move(direction: "previous" | "next") {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>("[data-carousel-card]");
    const distance = (firstCard?.offsetWidth ?? track.clientWidth * 0.8) + 20;

    track.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  }

  function animateCardsOnScroll() {
    const track = trackRef.current;
    if (!track) return;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    const cards = track.querySelectorAll<HTMLElement>("[data-carousel-card]");

    cards.forEach((card) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.min(Math.abs(cardCenter - trackCenter) / track.clientWidth, 1);
      const direction = cardCenter < trackCenter ? -1 : 1;

      gsap.to(card, {
        y: distance * 12,
        rotation: direction * distance * 1.5,
        duration: 0.35,
        overwrite: "auto",
        ease: "power2.out",
      });
    });
  }

  function handleWheel(event: WheelEvent<HTMLDivElement>) {
    const track = trackRef.current;
    if (!track || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

    event.preventDefault();
    track.scrollLeft += event.deltaY;
    animateCardsOnScroll();
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    const track = trackRef.current;
    if (!track) return;

    dragState.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
    };
    track.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const track = trackRef.current;
    if (!track || !dragState.current.active) return;

    track.scrollLeft = dragState.current.startScrollLeft - (event.clientX - dragState.current.startX);
    animateCardsOnScroll();
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    const track = trackRef.current;
    dragState.current.active = false;
    if (track?.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
  }

  return (
    <div ref={carouselRef} className="relative">
      <div
        ref={trackRef}
        className="-mx-4 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 select-none [scrollbar-width:none] active:cursor-grabbing sm:-mx-5 sm:px-5 lg:-mx-7 lg:px-7 [&::-webkit-scrollbar]:hidden"
        role="region"
        aria-label="Featured projects carousel"
        onScroll={animateCardsOnScroll}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        {slides.map((slide) => (
          <article
            key={slide.id}
            data-carousel-card
            className="group w-[78vw] shrink-0 snap-start will-change-transform sm:w-[46vw] lg:w-[calc((100%_-_40px)/3)]"
          >
            <div className="overflow-hidden bg-[#f35b04] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:rotate-[0.35deg]">
              <img
                src={slide.src}
                alt={slide.alt}
                className="aspect-[0.79/1] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
            </div>
            <div className="mt-2 flex items-end justify-between gap-4 pb-2">
              <div>
                <div className="text-[10px] font-[900] leading-none tracking-[-0.04em] text-[#111111]">
                  {slide.title}
                </div>
                <div className="mt-0.5 text-[9px] leading-none text-[#111111]/70">
                  {slide.location}
                </div>
              </div>
              <div className="text-[9px] font-[700] uppercase tracking-[0.1em] text-[#111111]/70">
                {slide.year}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-2 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => move("previous")}
          aria-label="Previous projects"
          className="grid h-8 w-8 place-items-center rounded-full border border-[#111111] bg-[#F9F9F9] text-[15px] leading-none transition-colors hover:bg-[#3a86ff] hover:text-[#F9F9F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          onClick={() => move("next")}
          aria-label="Next projects"
          className="grid h-8 w-8 place-items-center rounded-full border border-[#111111] bg-[#F9F9F9] text-[15px] leading-none transition-colors hover:bg-[#3a86ff] hover:text-[#F9F9F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
