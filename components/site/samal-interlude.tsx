import { Photograph } from "@/components/landing/editorial";

export const samalSitePlan = "/work/samal-site-plan.webp";

export function SamalInterlude() {
  return (
    <div className="grid grid-cols-12 items-start gap-x-grid gap-y-7">
      <div data-interlude-model="" className="relative col-span-7 aspect-[7/4] mix-blend-multiply md:col-span-3 md:col-start-2">
        <Photograph src="/work/samal-model.webp" alt="Isometric model of the Samal Rest House, terraces and planted grounds" sizes="(min-width: 768px) 24vw, 55vw" fit="contain" />
      </div>
      <div className="relative isolate col-span-11 col-start-2 aspect-[5/3] overflow-hidden bg-paper md:col-span-7 md:col-start-6 md:mt-[clamp(2.75rem,7vw,6.5rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-[8%] motion-reduce:hidden">
          <Photograph src={samalSitePlan} alt="" sizes="(min-width: 768px) 42vw, 67vw" fit="contain" className="mix-blend-multiply" />
        </div>
        <div data-interlude-rendering="" className="absolute inset-0 overflow-hidden bg-surface">
          <div data-interlude-exterior="" className="absolute inset-0">
            <Photograph src="/work/samal-veranda.webp" alt="Samal Rest House visualization with deep eaves shading the open veranda" sizes="(min-width: 768px) 57vw, 88vw" />
          </div>
        </div>
      </div>
    </div>
  );
}
