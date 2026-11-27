import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectFigures } from "@/components/landing/project-gallery";
import { readPortfolio } from "@/components/site/portfolio-data";
import { PortfolioViews } from "@/components/site/portfolio-views";
import { pageTitle, SitePage } from "@/components/site/site-page";

export const metadata: Metadata = {
  title: "Works | MXM Design Studio",
  description: "Explore MXM Design Studio’s architectural work in a gallery or project index.",
};

export default async function WorksPage() {
  const projects = await readPortfolio();
  return (
    <SitePage current="works">
      <section aria-labelledby="works-title" className="page-container pt-[clamp(3rem,9vw,9rem)] pb-section text-black">
        <h1 id="works-title" className={`${pageTitle} mb-[clamp(2rem,6vw,6rem)]`}>Works</h1>
        <Suspense fallback={<div data-gallery-motion=""><ProjectFigures projects={projects} /></div>}>
          <PortfolioViews projects={projects} />
        </Suspense>
      </section>
    </SitePage>
  );
}
