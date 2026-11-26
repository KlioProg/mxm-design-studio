import Link from "next/link";
import { Arrow, TextRollover } from "./editorial";
import { navLinks } from "./site-header";
import { enquiry, studio, studioPhoneHref } from "./studio-content";

function ProjectInvitation() {
  return (
    <section id="contact" aria-labelledby="invitation-title" className="page-container flex flex-1 flex-col justify-center py-[clamp(4.75rem,9.5vw,11rem)] text-black">
      <h2 id="invitation-title" className="font-display text-[clamp(2.25rem,10.6vw,3.125rem)] leading-[0.98] font-normal tracking-[-0.04em] sm:text-[clamp(2.875rem,7.25vw,8.5rem)]">
        <Link href="/contact" className="group/rollover flex w-full items-end justify-between gap-x-grid">
          <TextRollover text="Let's talk architecture." className="max-sm:max-w-[5.55em] [&>span]:pb-[0.1em]" />
          <span aria-hidden="true" className="mb-[0.14em] grid size-[clamp(2.375rem,0.6em,5.5rem)] shrink-0 place-items-center rounded-full bg-accent tracking-normal sm:mb-[0.25em]">
            <span className="flex text-[clamp(1.125rem,0.29em,2.5rem)] motion-safe:transition-transform motion-safe:duration-(--motion-roll) motion-safe:ease-roll motion-safe:engaged:translate-x-0.5 motion-safe:engaged:-translate-y-0.5 [&>span]:font-normal">
              <Arrow />
            </span>
          </span>
        </Link>
      </h2>
    </section>
  );
}

function LandingFooter({ name }: { name: string }) {
  return (
    <footer className="page-container pb-[clamp(2rem,4.5vw,5rem)] text-sm leading-[1.45] font-normal text-black">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-5 md:grid-cols-12 md:gap-grid">
        <div className="col-span-full md:col-span-4">
          <p className="group/rollover w-fit font-display text-base font-medium tracking-tight"><TextRollover text={name} className="block!" /></p>
          <p className="group/rollover mt-1 w-fit"><TextRollover text={studio.location} className="block!" /></p>
        </div>
        <address className="col-span-full grid justify-items-start not-italic md:col-span-4">
          <a href={enquiry()} className="group/rollover inline-flex min-h-6 max-w-full items-center"><TextRollover text={studio.email} className="wrap-anywhere" /></a>
          <a href={studioPhoneHref} className="group/rollover inline-flex min-h-6 items-center"><TextRollover text={studio.phone} /></a>
        </address>
        <nav aria-label="Footer navigation" className="grid grid-cols-[repeat(2,max-content)] justify-items-start gap-x-4 gap-y-1 sm:flex sm:flex-wrap md:col-span-2 md:grid md:grid-cols-1 md:gap-0">
          {navLinks.map(([text, href]) => (
            <a key={href} className="group/rollover inline-flex min-h-6 items-center" href={href}><TextRollover text={text} /></a>
          ))}
        </nav>
        <a href="#home" className="group/rollover inline-flex min-h-6 items-center gap-2 justify-self-end whitespace-nowrap md:col-span-2">
          <TextRollover text="Back to top" />
          <span aria-hidden="true"><TextRollover text="↑" /></span>
        </a>
      </div>
      <p className="group/rollover mt-6 w-fit text-xs md:mt-8"><TextRollover text={`© ${new Date().getFullYear()} ${name}`} className="block!" /></p>
    </footer>
  );
}

export function ClosingExperience({ name }: { name: string }) {
  return (
    <div data-closing-experience="" className="flex min-h-dvh flex-col">
      <ProjectInvitation />
      <LandingFooter name={name} />
    </div>
  );
}
