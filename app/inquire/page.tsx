import type { Metadata } from "next";
import { Arrow, TextRollover } from "@/components/landing/editorial";
import { enquiry, studio, studioPhoneHref } from "@/components/landing/studio-content";
import { SitePage } from "@/components/site/site-page";
import { CallRequestForm } from "./call-request-form";

export const metadata: Metadata = {
  title: "Inquire | MXM Design Studio",
  description: "Call or email MXM Design Studio in Davao City, or prepare a callback request for your project.",
};

const contactLink = "group/rollover inline-flex min-h-11 max-w-full items-center gap-2 tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2";

export default function InquirePage() {
  return (
    <SitePage current="inquire" invitation={false}>
      <div className="page-container pt-[clamp(3.5rem,8.5vw,8rem)] pb-section text-black">
        <h1 className="font-display text-display leading-[0.96] font-normal tracking-display">
          Let&apos;s talk <span className="block sm:inline">architecture.</span>
        </h1>

        <div className="mt-[clamp(3rem,7vw,7.5rem)] grid gap-y-10 md:grid-cols-12 md:gap-x-grid">
          <section aria-labelledby="contact-the-studio" className="min-w-0 md:col-span-5">
            <h2 id="contact-the-studio" className="font-display text-2xl leading-tight font-normal tracking-tight md:text-3xl">
              Contact the studio
            </h2>
            <address className="mt-3 grid justify-items-start not-italic md:mt-5">
              <a href={studioPhoneHref} className={`${contactLink} font-display text-[clamp(1.375rem,2.25vw,2.5rem)]`}>
                <TextRollover text={studio.phone} /> <Arrow />
              </a>
              <a href={enquiry()} className={`${contactLink} text-base md:text-xl`}>
                <TextRollover text={studio.email} className="wrap-anywhere" /> <Arrow />
              </a>
              <p className="mt-3 text-sm md:mt-5 md:text-base">{studio.location}</p>
            </address>
          </section>

          <section id="request-a-call" aria-labelledby="request-call-title" className="min-w-0 scroll-mt-28 md:col-span-6 md:col-start-7 md:scroll-mt-16 xl:col-span-5">
            <h2 id="request-call-title" className="font-display text-[clamp(1.75rem,3.5vw,3.5rem)] leading-tight font-normal tracking-tight">
              Request a call
            </h2>
            <CallRequestForm />
          </section>
        </div>
      </div>
    </SitePage>
  );
}
