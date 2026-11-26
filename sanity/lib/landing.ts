import type { SanityImageObject } from "@sanity/image-url";
import type { Profile, Project } from "@/components/landing/studio-content";
import { featuredProjectsQuery, studioProfileQuery } from "../queries/projectSection";
import { urlFor } from "./image";
import { sanityFetch } from "./live";

type PhotoSource = SanityImageObject | string | null;
type StudioRecord = Omit<Profile, "heroImage"> & { heroImage?: PhotoSource };
type ProjectRecord = Omit<Project, "image"> & { image?: PhotoSource };

function photoUrl(image?: PhotoSource) {
  if (typeof image === "string") return image;
  return image?.asset ? urlFor(image).width(2000).auto("format").url() : undefined;
}

export async function getLandingContent() {
  const [studio, portfolio] = await Promise.all([
    sanityFetch({ query: studioProfileQuery }),
    sanityFetch({ query: featuredProjectsQuery }),
  ]);
  const profile = studio.data as StudioRecord | null;
  const projects = portfolio.data as ProjectRecord[] | null;
  return {
    profile: profile && { ...profile, heroImage: photoUrl(profile.heroImage) },
    projects: projects?.map(project => ({ ...project, image: photoUrl(project.image) })),
  };
}
