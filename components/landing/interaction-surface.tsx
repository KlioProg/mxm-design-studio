"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useLandingMotion } from "./landing-motion";

export function InteractionSurface({ children }: { children: ReactNode }) {
  const surface = useRef<HTMLDivElement>(null);
  const pressed = useRef<HTMLElement | null>(null);
  const releaseTimer = useRef<number | undefined>(undefined);
  useLandingMotion(surface);

  function clearPress() {
    window.clearTimeout(releaseTimer.current);
    pressed.current?.removeAttribute("data-pressed");
    pressed.current = null;
  }

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("rollover") === "preview") {
      surface.current?.setAttribute("data-rollover-preview", "");
    }
    return clearPress;
  }, []);

  return (
    <div ref={surface} id="home" className="group/landing min-h-screen font-medium [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2"
      onPointerDownCapture={event => {
        if (event.pointerType === "mouse" || !event.isPrimary) return;
        clearPress();
        pressed.current = (event.target as Element).closest<HTMLElement>("a[href], button, summary");
        pressed.current?.setAttribute("data-pressed", "");
      }}
      onPointerUpCapture={() => {
        if (pressed.current) releaseTimer.current = window.setTimeout(clearPress, 220);
      }}
      onPointerCancelCapture={clearPress}>
      {children}
    </div>
  );
}
