import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { LeadPreviewTable } from "@/components/shared/lead-preview-table";

const audiences = [
  {
    tag: "LEAD GENERATION",
    title: "For sales teams and agencies",
    body: "CEOs, founders and marketing heads, with emails and LinkedIn profiles.",
    highlight: false,
  },
  {
    tag: "SKIP TRACING",
    title: "For real estate companies",
    body: "Current addresses, phone numbers and emails for property owners and heirs.",
    highlight: true,
  },
];

export function Hero() {
  return (
    <section id="top" className="border-b border-border">
      <div className="mx-auto flex max-w-300 flex-wrap items-center gap-x-12 gap-y-8 px-6 pb-12 pt-10">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-medium">
            <span className="flex items-center gap-2 text-success-foreground">
              <span className="size-2 rounded-full bg-[#2f6b4f]" />
              Taking new projects
            </span>
            <span className="text-muted-foreground">
              Lead generation · Skip tracing · Data research
            </span>
          </div>

          <h1 className="text-balance text-[clamp(2.4rem,4.6vw,4rem)] font-bold leading-none tracking-[-0.035em]">
            B2B leads and skip tracing, researched by hand.
          </h1>

          <p className="max-w-135 text-[17px] text-muted-foreground">
            I am Muhibbullah. I find the decision makers and property owners
            your team needs to reach, and deliver the contact details in Excel,
            CSV or Google Sheets.
          </p>

          <ul className="grid gap-3 sm:grid-cols-2">
            {audiences.map((a) => (
              <li
                key={a.title}
                className={
                  "flex flex-col gap-1.5 rounded-lg border p-4 " +
                  (a.highlight
                    ? "border-accent bg-accent/15"
                    : "border-border bg-card")
                }
              >
                <span
                  className={
                    "self-start rounded px-2 py-0.5 font-mono text-[10.5px] tracking-wider " +
                    (a.highlight
                      ? "bg-accent text-accent-foreground"
                      : "border border-border bg-background")
                  }
                >
                  {a.tag}
                </span>
                <h2 className="font-display text-[16px] font-semibold leading-snug tracking-tight">
                  {a.title}
                </h2>
                <p className="text-[13.5px] text-muted-foreground">{a.body}</p>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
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
            <span>Free sample first</span>
            <span>USA, UK, Australia, Canada, UAE</span>
            <span>Based in Bangladesh</span>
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