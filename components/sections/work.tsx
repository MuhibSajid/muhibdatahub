import Image from "next/image";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { tools } from "@/data/tools";
import { gallery } from "@/data/gallery";
import { site } from "@/data/site";

export function Work() {
  return (
    <section id="work" className="border-b border-border">
      <div className="mx-auto flex max-w-300 flex-col gap-10 px-6 py-20">
        <SectionHeading
          title="A closer look at the work"
          note="A clean handoff matters as much as accurate research."
        />

        <div className="flex flex-wrap gap-12">
          <div className="flex min-w-0 flex-[1.8_1_520px] flex-col gap-5">
            <h3 className="text-2xl font-semibold tracking-tight">
              Sample projects
            </h3>
            <p className="max-w-160 text-[15px] text-muted-foreground">
              Marketing agencies in Los Angeles, roof cleaners from Google Maps,
              Salesforce partner research, CEO and founder lists in Texas, and
              skip tracing lists. More screenshots are on Google Drive.
            </p>

            <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4">
              {gallery.map((item) => (
                <article
                  key={item.title}
                  className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card"
                >
                  <div className="relative aspect-16/10 w-full border-b border-border bg-muted">
                    <Image
                      src={item.image}
                      alt={`Spreadsheet screenshot: ${item.title}`}
                      fill
                      sizes="(min-width: 1024px) 260px, 50vw"
                      className="object-cover object-top-left"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <h4 className="text-[14.5px] font-semibold leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[12.5px] text-muted-foreground">
                      {item.note}
                    </p>
                    <span className="mt-auto self-start rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px]">
                      {item.tag}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-2 flex flex-col items-start gap-2">
              <a
                href={site.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: "lg" })}
              >
                View full portfolio on Google Drive ↗
              </a>
              <span className="text-[12.5px] text-muted-foreground">
                30+ project screenshots · Sample work
              </span>
            </div>
          </div>

          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-5 border-border md:border-l md:pl-8">
            <h3 className="text-2xl font-semibold tracking-tight">Tools I use</h3>
            <ul className="grid gap-2">
              {tools.map((tool) => (
                <li
                  key={tool.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 rounded-md border border-border px-3.5 py-2.5"
                >
                  <span className="text-[14px] font-medium">{tool.name}</span>
                  <span className="text-[12.5px] text-muted-foreground">
                    {tool.note}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 border-l-[3px] border-border pl-3.5 text-sm text-muted-foreground">
              All tools run on paid professional accounts. I follow GDPR and
              CAN-SPAM guidance and can sign an NDA.
            </p>
            <div className="flex items-center gap-3 border-t border-border pt-5 text-sm">
              <span className="flex size-8.5 flex-none items-center justify-center rounded-[5px] border border-foreground">
                <Check className="size-4" />
              </span>
              Careful research. Clear handoff.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}