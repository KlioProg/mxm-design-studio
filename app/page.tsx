import { HeroSection } from "@/components/landing/hero-section";
import { sanityFetch } from "@/sanity/lib/live";
import {
  featuredProjectsQuery,
  studioProfileQuery,
} from "@/sanity/queries/projectSection";

export default async function Home() {
  const [profileResponse, projectsResponse] = await Promise.all([
    sanityFetch({ query: studioProfileQuery }),
    sanityFetch({ query: featuredProjectsQuery }),
  ]);

  const profile = profileResponse.data as any;
  const projects = projectsResponse.data as any[] | null | undefined;

  return <HeroSection profile={profile} projects={projects} />;
}
