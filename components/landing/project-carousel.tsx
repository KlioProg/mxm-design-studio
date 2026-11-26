"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { ActionDot, interactivePhoto, label, Photograph, TextRollover } from "./editorial";
import type { Project } from "./studio-content";

function slideStep(track: HTMLDivElement) {
  return (track.children[1] as HTMLElement | undefined)?.offsetLeft ?? track.clientWidth;
}

function scrollPosition(track: HTMLDivElement) {
  const step = slideStep(track);
  const last = Math.round((track.scrollWidth - track.clientWidth) / (step || 1));
  const current = Math.min(last, Math.max(0, Math.round(track.scrollLeft / (step || 1))));
  return { current, last };
}

export function ProjectCarousel({ projects, onSelect }: { projects: Project[]; onSelect: (index: number) => void }) {
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; startX: number; startLeft: number; moved: boolean } | null>(null);
  const destination = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const [{ current, last }, setPosition] = useState({ current: 0, last: 0 });

  function updatePosition(track: HTMLDivElement) {
    const next = scrollPosition(track);
    setPosition(previous => previous.current === next.current && previous.last === next.last ? previous : next);
  }

  useEffect(() => {
    const track = viewport.current;
    if (!track) return;
    const observer = new ResizeObserver(() => updatePosition(track));
    observer.observe(track);
    updatePosition(track);
    return () => observer.disconnect();
  }, [projects.length]);

  function goTo(index: number) {
    const track = viewport.current;
    if (!track) return;
    const target = Math.min(scrollPosition(track).last, Math.max(0, index));
    const left = Math.min(target * slideStep(track), track.scrollWidth - track.clientWidth);
    destination.current = Math.abs(track.scrollLeft - left) < 1 ? null : target;
    track.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function stepBy(direction: number) {
    goTo((destination.current ?? current) + direction);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false;
    destination.current = null;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { id: event.pointerId, startX: event.clientX, startLeft: event.currentTarget.scrollLeft, moved: false };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const active = drag.current;
    if (!active || active.id !== event.pointerId) return;
    const track = event.currentTarget;
    const distance = active.startX - event.clientX;
    if (!active.moved) {
      if (Math.abs(distance) < 6) return;
      active.moved = true;
      suppressClick.current = true;
      track.dataset.dragging = "";
      track.setPointerCapture(event.pointerId);
    }
    track.scrollLeft = active.startLeft + distance;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const active = drag.current;
    if (!active || active.id !== event.pointerId) return;
    drag.current = null;
    if (active.moved) {
      const track = event.currentTarget;
      const { current } = scrollPosition(track);
      delete track.dataset.dragging;
      goTo(current);
    }
  }

  const count = projects.length;
  const from = current + 1;
  const to = Math.min(count, current + count - last);
  const format = (position: number) => String(position).padStart(2, "0");

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Featured project slides">
      <div className="relative">
        <div
          ref={viewport}
          role="group"
          aria-label="Project cards. Use the left and right arrow keys to browse."
          tabIndex={0}
          className="relative grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-grid overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] outline-offset-2 select-none focus-visible:outline-2 data-dragging:cursor-grabbing data-dragging:snap-none sm:auto-cols-[calc((100%-var(--spacing-grid))/2)] lg:auto-cols-[calc((100%-2*var(--spacing-grid))/3)]"
          onScroll={event => updatePosition(event.currentTarget)}
          onScrollEnd={() => { destination.current = null; }}
          onWheel={() => { destination.current = null; }}
          onKeyDown={event => {
            if (event.target !== event.currentTarget) return;
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            stepBy(event.key === "ArrowLeft" ? -1 : 1);
          }}
          onDragStart={event => event.preventDefault()}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onPointerLeave={event => {
            if (!drag.current?.moved) endDrag(event);
          }}
          onClickCapture={event => {
            if (!suppressClick.current || event.detail === 0) return;
            suppressClick.current = false;
            event.stopPropagation();
          }}
        >
          {projects.map((project, index) => (
            <div key={project._id} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${count}`} className="min-w-0 snap-start">
              <Button type="button" variant="project" size="content" className="flex h-full w-full flex-col items-stretch" aria-label={`View ${project.title}`} onClick={() => onSelect(index)}>
                <span className="relative block aspect-square overflow-hidden rounded-control bg-white/8">
                  {project.image && <Photograph src={project.image} alt="" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={interactivePhoto} />}
                </span>
                <span className="mt-3 flex items-start justify-between gap-3 border-t border-white/20 px-1 pt-3">
                  <span className="min-w-0">
                    <TextRollover text={project.title} className="text-lg font-bold tracking-tight sm:text-xl" />
                    <span className="mt-1 block text-sm text-paper/70">{[project.location, project.year].filter(Boolean).join(" · ")}</span>
                  </span>
                  <span className="mt-2 flex"><ActionDot /></span>
                </span>
              </Button>
            </div>
          ))}
        </div>
        {last > 0 && (
          <div className="pointer-events-none absolute inset-x-2 top-[calc(50%-2.75rem)] flex -translate-y-1/2 justify-between sm:inset-x-3">
            <Button type="button" aria-label="Previous slide" aria-disabled={current === 0} onClick={() => stepBy(-1)}
              className="pointer-events-auto size-11 min-h-0 rounded-full bg-ink p-0 text-xl text-paper hover:bg-paper hover:text-ink aria-disabled:opacity-55">
              <TextRollover text="←" />
            </Button>
            <Button type="button" aria-label="Next slide" aria-disabled={current === last} onClick={() => stepBy(1)}
              className="pointer-events-auto size-11 min-h-0 rounded-full bg-ink p-0 text-xl text-paper hover:bg-paper hover:text-ink aria-disabled:opacity-55">
              <TextRollover text="→" />
            </Button>
          </div>
        )}
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/20 pt-2">
        <p className={`${label} tabular-nums text-paper/75`} aria-live="polite">
          <span className="sr-only">Showing slides </span>{format(from)}{to > from && `–${format(to)}`} / {format(count)}
        </p>
        {last > 0 && <div className="flex flex-wrap items-center" role="group" aria-label="Slide pagination">
          {Array.from({ length: last + 1 }, (_, index) => (
            <button key={index} type="button" aria-label={`Go to slide ${index + 1}`} aria-current={current === index ? "true" : undefined}
              className="group grid size-8 cursor-pointer place-items-center rounded-full" onClick={() => goTo(index)}>
              <span aria-hidden="true" className="size-2 rounded-full bg-paper/35 group-hover:bg-paper group-aria-current:bg-accent" />
            </button>
          ))}
        </div>}
      </div>
    </div>
  );
}
