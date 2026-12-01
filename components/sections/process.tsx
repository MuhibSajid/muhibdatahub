import { SectionHeading } from "@/components/shared/section-heading";
import { steps } from "@/data/process";

export function Process() {
  return (
    <section id="process" className="border-b border-border">
      <div className="mx-auto flex max-w-300 flex-col gap-10 px-6 py-20">
        <SectionHeading
          title="How a project works"
          note="A clear brief, a useful sample and a delivery format your team can put to work."
        />

        <ol className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] border-l border-t border-border">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex min-w-0 items-start gap-4 border-b border-r border-border p-6"
            >
              <span
                className={
                  "flex size-8.5 flex-none items-center justify-center rounded border font-mono text-xs " +
                  (i === 1
                    ? "border-transparent bg-accent text-accent-foreground"
                    : "border-border bg-background")
                }
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex min-w-0 flex-col gap-1.5">
                <h3 className="text-[19px] font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="text-[14.5px] text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}