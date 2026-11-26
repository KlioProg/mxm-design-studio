import Image from "next/image";
import { Button } from "@/components/ui/button";

export const label = "text-caption font-bold uppercase tracking-label";
export const sectionOffset = "scroll-mt-header md:scroll-mt-14";
export const interactivePhoto = "motion-safe:transition-transform motion-safe:duration-(--motion-roll) motion-safe:ease-roll motion-safe:engaged:scale-[1.025]";
export const pillAction = "group/rollover inline-flex min-h-11 w-fit items-center gap-4 rounded-full px-4 text-sm leading-none font-bold";
export const pillArrow = "motion-safe:transition-transform motion-safe:ease-roll motion-safe:engaged:translate-x-1";

export function Arrow({ direction = "up-right" }: { direction?: "up-right" | "down" | "right" }) {
  return <span aria-hidden="true" className="inline-block font-sans font-medium leading-none">{direction === "down" ? "↓" : direction === "right" ? "→" : "↗"}</span>;
}

export function TextRollover({ text, className = "" }: { text: string; className?: string }) {
  const layer = [
    "block rollover-motion:transition-transform rollover-motion:duration-(--motion-roll) rollover-motion:ease-roll",
    "rollover-motion:group-[:hover]/rollover:-translate-y-full",
    "rollover-motion:group-focus-visible/rollover:-translate-y-full",
    "rollover-motion:group-data-[pressed]/rollover:-translate-y-full",
  ].join(" ");

  return (
    <span className={`relative inline-block min-w-0 max-w-full overflow-hidden align-middle ${className}`}>
      <span className={layer}>{text}</span>
      <span aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-full select-none ${layer}`}>{text}</span>
    </span>
  );
}

export function ActionDot() {
  return <span aria-hidden="true" className="size-[0.7em] shrink-0 rounded-full border border-current engaged:bg-current motion-safe:transition-[scale,background-color] motion-safe:duration-(--motion-roll) motion-safe:ease-roll motion-safe:engaged:scale-60" />;
}

export function TextLink({ href, children }: { href: string; children: string }) {
  return (
    <Button asChild variant="link" className="gap-6 px-0">
      <a href={href}><TextRollover text={children} /><ActionDot /></a>
    </Button>
  );
}

export function Photograph({ src, alt, sizes, className = "", fit = "cover", eager = false }: {
  src: string; alt: string; sizes: string; className?: string; fit?: "cover" | "contain"; eager?: boolean;
}) {
  const originalUrl = /^https?:\/\//.test(src) && !src.startsWith("https://cdn.sanity.io/");
  return <Image src={src} alt={alt} fill sizes={sizes} unoptimized={originalUrl} loading={eager ? "eager" : "lazy"}
    fetchPriority={eager ? "high" : undefined} className={`${fit === "contain" ? "object-contain" : "object-cover"} ${className}`} />;
}
