"use client";

import { useState, type FormEvent } from "react";
import { Arrow, pillAction, pillArrow, TextRollover } from "@/components/landing/editorial";
import { enquiry } from "@/components/landing/studio-content";

const fieldClass = "w-full rounded-none border-b border-muted bg-transparent py-3 text-base font-medium placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:text-lg";
const subject = "Project callback request";

export function CallRequestForm() {
  const [draftHref, setDraftHref] = useState("");

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const contact = String(fields.get("contact") ?? "").trim();
    const project = String(fields.get("project") ?? "").trim();
    const body = [`Name: ${name}`, `Phone or email: ${contact}`, "", "About the project:", project].join("\r\n");
    const href = enquiry(subject, body);
    setDraftHref(href);
    window.location.assign(href);
  }

  return (
    <form action={enquiry(subject)} method="post" encType="text/plain" onSubmit={prepareRequest} onChange={() => setDraftHref("")} className="mt-7 grid gap-5 md:mt-10 md:gap-6">
      <label className="grid gap-1 text-sm font-bold md:text-base">
        Name
        <input name="name" autoComplete="name" required pattern={String.raw`.*\S.*`} maxLength={120} placeholder="Your full name" className={fieldClass} />
      </label>
      <label className="grid gap-1 text-sm font-bold md:text-base">
        Phone or email
        <input name="contact" required pattern={String.raw`.*\S.*`} maxLength={160} placeholder="Where can we reach you?" aria-describedby="call-request-hint" className={fieldClass} />
      </label>
      <label className="grid gap-1 text-sm font-bold md:text-base">
        About your project
        <textarea name="project" rows={3} maxLength={1200} placeholder="A few words about what you have in mind." className={`${fieldClass} resize-y`} />
      </label>
      <div className="pt-2">
        <button type="submit" className={`${pillAction} cursor-pointer gap-5 bg-ink text-paper focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink md:min-h-12 md:px-6 md:text-base`}>
          <TextRollover text="Request a call" />
          <span className={pillArrow}><Arrow direction="right" /></span>
        </button>
        <p id="call-request-hint" className="mt-4 text-sm leading-snug text-muted md:text-base">
          Add a phone number for a call back. The button opens a draft to send from your email app.
        </p>
        <p role="status" className="text-sm leading-snug md:text-base">
          {draftHref && (
            <a href={draftHref} className="group/rollover mt-2 inline-block font-bold focus-visible:outline-2 focus-visible:outline-offset-2">
              <TextRollover text="Open your email draft again" />
            </a>
          )}
        </p>
      </div>
    </form>
  );
}
