import Link from "next/link";
import { Arrow, pillAction, pillArrow, TextRollover } from "./editorial";

export const navLinks = [
  ["Work", "#projects"],
  ["Practice", "#practice"],
  ["Studio", "#info"],
  ["Enquire", "#contact"],
];

export function DiscussProjectLink({ href = "/contact", className = "" }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={`${pillAction} bg-[#b1f90b] tracking-normal whitespace-nowrap text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-paper max-sm:gap-2 max-sm:px-3 ${className}`}>
      <TextRollover text="Discuss your project" />
      <span className={pillArrow}><Arrow /></span>
    </Link>
  );
}

export function SiteHeader({ name, contactPage = false }: { name: string; contactPage?: boolean }) {
  return (
    <header>
      <a href="#main" className="group/rollover sr-only z-50 bg-ink p-3 text-paper focus:not-sr-only focus:fixed focus:top-0 focus:left-0">
        <TextRollover text="Skip to content" />
      </a>
      <nav aria-label="Main navigation" className="page-container grid grid-cols-[minmax(0,1fr)_11rem] grid-rows-[3.5rem_2.75rem] items-center gap-x-3 text-sm leading-tight font-bold tracking-[-0.04em] md:h-14 md:grid-cols-[minmax(0,1fr)_auto_13rem] md:grid-rows-1 md:gap-x-4 lg:text-lg xl:grid-cols-[40%_auto_1fr]">
        <a href={contactPage ? "/#home" : "#home"} className="group/rollover flex min-h-11 min-w-0 items-center justify-self-start font-display text-[clamp(1rem,2.1vw,2rem)] font-normal tracking-tight max-[360px]:text-sm">
          <TextRollover text={name} className="[&>span]:pe-1" />
        </a>
        <ul className="col-span-full row-start-2 flex justify-between gap-x-1 md:col-span-1 md:row-start-auto md:gap-[clamp(1rem,2.8vw,3rem)]">
          {navLinks.map(([label, href]) => (
            <li key={href}>
              <a href={contactPage ? `/${href}` : href} className="group/rollover inline-flex min-h-11 items-center gap-0.5 whitespace-nowrap">
                <span aria-hidden="true">[</span><TextRollover text={label} /><span aria-hidden="true">]</span>
              </a>
            </li>
          ))}
        </ul>
        <DiscussProjectLink href={contactPage ? "#request-a-call" : undefined} className="fixed top-1.5 right-4 z-40 group-[.invitation-visible]/landing:not-focus:invisible md:right-[1.2vw]" />
      </nav>
    </header>
  );
}

