"use client";

import { useState, type FormEvent } from "react";
import { PillLabel, pillAction, TextRollover } from "@/components/landing/editorial";
import { enquiry } from "@/components/landing/studio-content";

const fieldClass = "w-full rounded-none border-b border-ink/60 bg-transparent py-2 text-base font-normal focus-visible:outline-2 focus-visible:outline-offset-2 md:text-lg";
const subject = "Project callback request";

export function CallRequestForm() {
  const [draftHref, setDraftHref] = useState("");

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const phone = String(fields.get("phone") ?? "").trim();
    const project = String(fields.get("project") ?? "").trim();
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      ...(project ? ["", "About the project:", project] : []),
    ].join("\r\n");
    const href = enquiry(subject, body);
    setDraftHref(href);
    window.location.assign(href);
  }

  return (
    <form action={enquiry(subject)} method="post" encType="text/plain" onSubmit={prepareRequest} onChange={() => setDraftHref("")} className="mt-5 grid gap-4 md:mt-6 md:gap-6">
      <label className="grid gap-1 text-sm font-medium md:text-base">
        <span>Name <span aria-hidden="true" className="font-normal">(required)</span></span>
        <input name="name" autoComplete="name" required pattern={String.raw`.*\S.*`} maxLength={120} className={fieldClass} />
      </label>
      <label className="grid gap-1 text-sm font-medium md:text-base">
        <span>Phone number <span aria-hidden="true" className="font-normal">(required)</span></span>
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          required
          pattern={String.raw`(?=(?:.*[0-9]){7,})[0-9+\s\(\).\-]+`}
          title="Enter a phone number with at least seven digits."
          maxLength={40}
          className={fieldClass}
        />
      </label>
      <label className="grid gap-1 text-sm font-medium md:text-base">
        <span>Project details <span className="font-normal">(optional)</span></span>
        <textarea name="project" rows={2} maxLength={600} placeholder="e.g. A home in Davao City" className={`${fieldClass} resize-y placeholder:text-ink`} />
      </label>
      <div>
        <button type="submit" aria-describedby="call-request-hint" className={`${pillAction} cursor-pointer bg-accent text-black focus-visible:outline-2 focus-visible:outline-offset-3 md:min-h-12 md:px-5`}>
          <PillLabel text="Open email draft" />
        </button>
        <p id="call-request-hint" className="mt-3 max-w-[34ch] text-sm leading-snug md:text-base">
          Review and send your draft from your email app.
        </p>
        <p role="status" className="sr-only">{draftHref && "Email draft ready. Open it again with the link below."}</p>
        {draftHref && (
          <a href={draftHref} className="group/rollover inline-flex min-h-11 items-center text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 md:text-base">
            <TextRollover text="Open your email draft again" />
          </a>
        )}
      </div>
    </form>
  );
}
