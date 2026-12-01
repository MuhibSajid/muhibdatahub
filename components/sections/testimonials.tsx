import { SectionHeading } from "@/components/shared/section-heading";

const reviews = ["01", "02", "03"];

export function Testimonials() {
  return (
    <section className="border-b border-border bg-band">
      <div className="mx-auto flex max-w-300 flex-col gap-10 px-6 py-20">
        <SectionHeading
          title="Notes from past clients"
          note="Client feedback will be added here with permission."
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] border-l border-t border-border bg-background">
          {reviews.map((n) => (
            <figure
              key={n}
              className="flex min-w-0 flex-col gap-5 border-b border-r border-border p-6"
            >
              <figcaption className="font-mono text-xs text-primary">
                Review {n}
              </figcaption>
              <blockquote className="min-h-18 text-[15px] text-muted-foreground">
                Client review placeholder. Add a real one or two sentence review
                here.
              </blockquote>
              <div className="border-t border-border pt-3.5 text-[13.5px]">
                <b className="font-semibold">Client name</b>{" "}
                <span className="text-muted-foreground">· Country</span>
              </div>
            </figure>
          ))}
        </div>

                <p className="text-[13.5px] text-muted-foreground">
          Fiverr / Upwork rating: add your current rating here.
        </p>
      </div>
    </section>
  );
}