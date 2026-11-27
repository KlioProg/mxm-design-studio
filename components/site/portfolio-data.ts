import { cache } from "react";
import { selectPortfolioProjects } from "@/components/landing/studio-content";

export const readPortfolio = cache(async () => {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || !process.env.NEXT_PUBLIC_SANITY_DATASET) return selectPortfolioProjects();
  const { getLandingContent } = await import("@/sanity/lib/landing");
  const { projects } = await getLandingContent();
  return selectPortfolioProjects(projects);
});
