import { HeroSection } from "@/components/landing/hero-section";

export default async function Home() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || !process.env.NEXT_PUBLIC_SANITY_DATASET) {
    return <HeroSection />;
  }

  const { getLandingContent } = await import("@/sanity/lib/landing");
  return <HeroSection {...await getLandingContent()} />;
}
