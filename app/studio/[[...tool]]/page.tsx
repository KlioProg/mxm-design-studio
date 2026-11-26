import { notFound } from "next/navigation";
import { NextStudio } from "next-sanity/studio";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default async function StudioPage() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || !process.env.NEXT_PUBLIC_SANITY_DATASET) notFound();
  const { default: config } = await import("../../../sanity.config");
  return <NextStudio config={config} />;
}
