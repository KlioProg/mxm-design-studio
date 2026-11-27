import Link from "next/link";
import { Arrow, pillAction, pillArrow, TextRollover } from "./editorial";

export const navLinks = [
  ["Works", "/works", "works"],
  ["Practice", "/practice", "practice"],
  ["Studio", "/studio", "studio"],
  ["Inquire", "/inquire", "inquire"],
] as const;

export type SiteSection = "home" | (typeof navLinks)[number][2];

export function DiscussProjectLink({ href = "/inquire", className = "" }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={`${pillAction} bg-[#b1f90b] tracking-normal whitespace-nowrap text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-paper max-sm:gap-2 max-sm:px-3 ${className}`}>
      <TextRollover text="Discuss your project" />
      <span className={pillArrow}><Arrow /></span>
    </Link>
  );
}

export function SiteHeader({ name, current = "home" }: { name: string; current?: SiteSection }) {
  return (
    <>
    <header className="pointer-events-none sticky top-0 z-30 text-white mix-blend-difference [&_a]:pointer-events-auto">
      <a href="#main" className="group/rollover sr-only z-50 bg-black p-3 text-white focus:not-sr-only focus:fixed focus:top-0 focus:left-0">
        <TextRollover text="Skip to content" />
      </a>
      <nav aria-label="Main navigation" className="page-container grid grid-cols-[minmax(0,1fr)_11rem] grid-rows-[3.5rem_2.75rem] items-center gap-x-3 text-sm leading-tight font-medium tracking-[-0.04em] md:h-14 md:grid-cols-[minmax(0,1fr)_auto_13rem] md:grid-rows-1 md:gap-x-4 lg:text-lg xl:grid-cols-[40%_auto_1fr]">
        <Link href="/" aria-current={current === "home" ? "page" : undefined} className="group/rollover flex min-h-11 min-w-0 items-center justify-self-start font-display text-[clamp(1rem,2.1vw,2rem)] font-normal tracking-tight max-[360px]:text-sm">
          <TextRollover text={name} className="[&>span]:pe-1" />
        </Link>
        <ul className="col-span-full row-start-2 flex justify-between gap-x-1 md:col-span-1 md:row-start-auto md:gap-[clamp(1rem,2.8vw,3rem)]">
          {navLinks.map(([label, href, section]) => (
            <li key={href}>
              <Link href={href} aria-current={current === section ? "location" : undefined} className="group/rollover inline-flex min-h-11 items-center gap-0.5 whitespace-nowrap aria-[current]:font-semibold">
                <span aria-hidden="true">[</span><TextRollover text={label} /><span aria-hidden="true">]</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
    {current === "home" && (
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 page-container flex h-14 items-center justify-end">
        <DiscussProjectLink className="pointer-events-auto" />
      </div>
    )}
    </>
  );
}

