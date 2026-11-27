import { Photograph } from "@/components/landing/editorial";

export type OpeningOrigin = "left" | "right" | "center" | "bottom";

export function ArchitecturalOpening({ src, alt, sizes, className = "", eager = false, origin = "center" }: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
  origin?: OpeningOrigin;
}) {
  return (
    <div data-architectural-opening={origin} className={`relative overflow-hidden ${className}`}>
      <div data-opening-image="" className="absolute inset-0 overflow-hidden">
        <Photograph src={src} alt={alt} sizes={sizes} eager={eager} />
      </div>
    </div>
  );
}
