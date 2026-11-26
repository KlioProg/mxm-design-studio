import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, sectionOffset, TextRollover } from "@/components/landing/editorial";
import { SiteHeader } from "@/components/landing/site-header";
import { enquiry, studio, studioPhoneHref } from "@/components/landing/studio-content";
import { CallRequestForm } from "./call-request-form";

export const metadata: Metadata = {
  title: "Discuss your project | MXM Design Studio",
  description: "Call or email MXM Design Studio in Davao City, or prepare a callback request for your project.",
};

export default function ContactPage() {
  return (
    <div id="home" className="flex min-h-screen flex-col font-medium">
      <SiteHeader name={studio.name} contactPage />
      <main id="main" tabIndex={-1} className={`mx-auto w-full max-w-[120rem] flex-1 px-4 pt-[clamp(4rem,9vw,10rem)] pb-[clamp(5rem,14vw,17rem)] sm:px-[6vw] lg:px-[9vw] ${sectionOffset}`}>
        <h1 className="font-display text-[clamp(2.75rem,6.25vw,7.5rem)] leading-[0.99] font-normal tracking-display">
          Let’s discuss<br />your project.
        </h1>
        <p className="mt-6 text-lg leading-snug text-muted md:mt-10 md:text-2xl">Tell us what you have in mind.</p>

        <div className="mt-[clamp(3.5rem,6.25vw,7.5rem)] grid gap-14 md:grid-cols-2 md:gap-x-[3vw]">
          <section aria-labelledby="call-the-studio" className="min-w-0">
            <h2 id="call-the-studio" className="text-xl font-bold md:text-2xl">Call the studio</h2>
            <a href={studioPhoneHref} className="group/rollover mt-3 inline-flex max-w-full items-baseline gap-2 font-display text-[clamp(1.6rem,2.5vw,2.75rem)] leading-tight tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 md:mt-5">
              <TextRollover text={studio.phone} /><Arrow />
            </a>
            <p className="mt-4 text-base text-muted md:mt-8 md:text-lg">For new project enquiries.</p>

            <div className="mt-8 md:mt-[clamp(2.5rem,4vw,4.5rem)]">
              <p className="text-base text-muted md:text-lg">Or email us</p>
              <a href={enquiry()} className="group/rollover mt-2 inline-flex max-w-full items-baseline gap-2 text-[clamp(1.1rem,1.5vw,1.75rem)] leading-tight tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2">
                <TextRollover text={studio.email} className="wrap-anywhere" /><Arrow />
              </a>
            </div>

            <div className="mt-8 md:mt-[clamp(3rem,6vw,7rem)]">
              <h3 className="text-base text-muted md:text-lg">Studio address</h3>
              <address className="mt-3 text-base leading-relaxed not-italic md:text-xl">
                {studio.streetAddress}<br />{studio.neighborhood}
                <p className="mt-3 text-base text-muted md:text-lg">{studio.location}</p>
              </address>
            </div>
          </section>

          <section id="request-a-call" aria-labelledby="request-call-title" className={`min-w-0 ${sectionOffset}`}>
            <h2 id="request-call-title" className="font-display text-[clamp(1.85rem,2.15vw,2.5rem)] leading-tight font-medium tracking-tight">Request a call</h2>
            <p className="mt-2 text-base text-muted md:text-xl">Prefer us to get in touch?</p>
            <CallRequestForm />
          </section>
        </div>
      </main>
      <footer className="page-container flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-[clamp(2rem,4vw,5rem)] text-base md:text-lg">
        <Link href="/" className="group/rollover font-bold"><TextRollover text={studio.name} /></Link>
        <p className="group/rollover text-muted"><TextRollover text={studio.location} className="block!" /></p>
      </footer>
    </div>
  );
}
