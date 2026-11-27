import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { selectPortfolioProjects } from "@/components/landing/studio-content";
import { readPortfolio } from "@/components/site/portfolio-data";
import { ProjectDetail } from "@/components/site/project-detail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return selectPortfolioProjects().map(project => ({ slug: project._id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = (await readPortfolio()).find(work => work._id === slug);
  if (!project) notFound();
  return { title: `${project.title} | MXM Design Studio`, description: project.shortDescription ?? project.alt };
}

export default async function IndividualProject({ params }: Props) {
  const { slug } = await params;
  const projects = await readPortfolio();
  const index = projects.findIndex(work => work._id === slug);
  if (index < 0) notFound();
  return <ProjectDetail project={projects[index]} previous={projects[index - 1]} next={projects[index + 1]} />;
}
