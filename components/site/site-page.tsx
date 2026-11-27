import type { ReactNode } from "react";
import { sectionOffset } from "@/components/landing/editorial";
import { InteractionSurface } from "@/components/landing/interaction-surface";
import { ClosingExperience, LandingFooter } from "@/components/landing/landing-close";
import { SiteHeader, type SiteSection } from "@/components/landing/site-header";
import { studio } from "@/components/landing/studio-content";

export const pageTitle = "font-display text-[clamp(2.75rem,9.6vw,5rem)] leading-[0.98] font-normal tracking-tight text-black md:text-[clamp(5rem,8.6vw,10.5rem)]";

export function SitePage({ current, children, invitation = true }: {
  current: Exclude<SiteSection, "home">;
  children: ReactNode;
  invitation?: boolean;
}) {
  return (
    <InteractionSurface>
      <SiteHeader name={studio.name} current={current} />
      <main id="main" data-route-arrival="" tabIndex={-1} className={sectionOffset}>
        {children}
      </main>
      {invitation ? <ClosingExperience name={studio.name} /> : <LandingFooter name={studio.name} />}
    </InteractionSurface>
  );
}
