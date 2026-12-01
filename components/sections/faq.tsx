import { SectionHeading } from "@/components/shared/section-heading";
import { faqs } from "@/data/faqs";

export function Faq() {
  return (
    <section id="faq" className="border-b border-border">
      <div className="mx-auto flex max-w-300 flex-col gap-8 px-6 py-20">
        <SectionHeading
          title="Questions, answered"
          note="A few details to help you decide if the workflow fits."
        />

        <div className="border-t border-border">
          {faqs.map((item) => (
            <details key={item.q} className="group border-b border-border">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-xl font-semibold tracking-tight">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className="w-6 flex-none text-center text-2xl text-primary transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-180 pb-6 text-[15.5px] text-muted-foreground">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}