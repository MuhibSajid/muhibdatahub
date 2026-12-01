import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { LeadPreviewTable } from "@/components/shared/lead-preview-table";

export function Hero() {
  return (
    <section id="top" className="border-b border-border">
      <div className="mx-auto flex max-w-300 flex-wrap items-center gap-x-12 gap-y-8 px-6 pb-12 pt-10">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
          <div className="flex items-center gap-2 text-[13px] font-medium text-success-foreground">
            <span className="size-2 rounded-full bg-[#2f6b4f]" />
            Taking new projects
          </div>

          <h1 className="text-balance text-[clamp(2.4rem,4.6vw,4rem)] font-bold leading-none tracking-[-0.035em]">
            Lead lists your sales team can use on day one.
          </h1>

          <p className="max-w-130 text-[17px] text-muted-foreground">
            I am Muhibbullah, a B2B lead generation and data entry specialist in
            Bangladesh. I build manually verified, clean lead lists in Excel,
            CSV or Google Sheets for clients in the USA, UK, Australia, Canada
            and UAE.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="#contact" className={buttonVariants({ size: "lg" })}>
              Get a free sample
            </Link>
            <Link
              href="#work"
              className={
                buttonVariants({ variant: "outline", size: "lg" }) +
                " border border-foreground"
              }
            >
              See my work
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-1 border-l-[3px] border-accent pl-3 text-sm text-muted-foreground">
            <span>Based in Bangladesh</span>
            <span>Working across five markets</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_520px] flex-col">
          <div className="relative aspect-[1.6] w-full overflow-hidden rounded-2xl border border-border bg-[#f1f2ee]">
            <Image
              src="/images/hero-banner.jpg"
              alt="Illustration of a desk with a spreadsheet of verified contacts, profile cards and envelopes flowing into it"
              fill
              priority
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover object-[85%_50%]"
            />
          </div>
          <div className="relative z-10 -mt-12 self-start px-3 sm:px-4">
            <LeadPreviewTable />
          </div>
          <p className="mt-2 text-[12.5px] text-muted-foreground">
            Sample rows with made-up names. Your free sample uses real data from
            your industry.
          </p>
        </div>
      </div>
    </section>
  );
}