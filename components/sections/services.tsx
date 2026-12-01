import { SectionHeading } from "@/components/shared/section-heading";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="border-b border-border">
      <div className="mx-auto flex max-w-300 flex-col gap-10 px-6 py-20">
        <SectionHeading
          title="Useful data, ready for your next move."
          note="Research and list-building support for sales teams, agencies and local businesses."
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] border-l border-t border-border">
          {services.map((service, i) => (
            <article
              key={service.title}
              className={
                "flex min-w-0 flex-col gap-3.5 border-b border-r border-border p-6 pb-8 " +
                (i === 0 ? "bg-accent/15" : "")
              }
            >
              <span
                className={
                  "self-start rounded border px-2 py-1 font-mono text-[11px] tracking-wider " +
                  (i === 0
                    ? "border-transparent bg-accent text-accent-foreground"
                    : "border-border bg-background text-foreground")
                }
              >
                {service.tag}
              </span>
              <h3 className="mt-2 text-[21px] font-semibold leading-tight tracking-tight">
                {service.title}
              </h3>
              <p className="text-[14.5px] text-muted-foreground">{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}