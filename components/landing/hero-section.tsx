import { sectionOffset } from "./editorial";
import { HeroEntrance } from "./hero-parallax";
import { InteractionSurface } from "./interaction-surface";
import { ClosingExperience } from "./landing-close";
import { ProjectGallery } from "./project-gallery";
import { SiteHeader } from "./site-header";
import { ArchitecturalThinking, StudioApproach, StudioPractice, StudioStory } from "./studio-story";
import { featured, photos, studio, type Profile } from "./studio-content";

export function HeroSection({ profile }: { profile?: Profile | null }) {
  const name = profile?.name || studio.name;
  return (
    <InteractionSurface>
      <SiteHeader name={name} />
      <main id="main" tabIndex={-1} className={sectionOffset}>
        <HeroEntrance title={profile?.heroTitle || profile?.tagline || studio.title} subtitle={profile?.heroSubtitle} image={profile?.heroImage || photos.exterior} />
        <ProjectGallery featuredProjects={featured} title={profile?.featuredProjectsLabel || "Featured works"} />
        <StudioApproach />
        <StudioStory />
        <ArchitecturalThinking />
        <StudioPractice />
      </main>
      <ClosingExperience name={name} />
    </InteractionSurface>
  );
}
