import {
  Briefcase,
  Check,
  Eraser,
  Globe,
  Mail,
  MapPin,
  Search,
  Table,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { serviceGroups } from "@/data/services";

const icons: Record<string, LucideIcon> = {
  users: Users,
  map: MapPin,
  mail: Mail,
  briefcase: Briefcase,
  search: Search,
  table: Table,
  eraser: Eraser,
  globe: Globe,
};

export function Services() {
  return (
    <section id="services" className="border-b border-border">
      <div className="mx-auto flex max-w-300 flex-col gap-10 px-6 py-20">
        <SectionHeading
          title="What I do"
          note="Pick the group that matches your work. Every list starts with a free sample."
        />

        <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr_1fr]">
          {serviceGroups.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`group-${group.id}`}
              className={
                "flex min-w-0 flex-col gap-5 rounded-lg border p-6 " +
                (group.highlight
                  ? "border-accent bg-accent/15"
                  : "border-border bg-card")
              }
            >
              <header className="flex flex-col gap-1.5">
                <h3
                  id={`group-${group.id}`}
                  className="text-[22px] font-semibold leading-tight tracking-tight"
                >
                  {group.label}
                </h3>
                <p className="text-[13.5px] text-muted-foreground">{group.note}</p>
              </header>

              <ul className="flex flex-col gap-5 border-t border-border pt-5">
                {group.items.map((item) => {
                  const Icon = icons[item.icon] ?? Globe;
                  return (
                    <li key={item.title} className="flex items-start gap-3.5">
                      <span
                        className={
                          "flex size-9 flex-none items-center justify-center rounded-md " +
                          (group.highlight
                            ? "bg-accent text-accent-foreground"
                            : "border border-border bg-background")
                        }
                      >
                        <Icon className="size-4.5" aria-hidden="true" />
                      </span>
                      <div className="flex min-w-0 flex-col gap-1">
                        <h4 className="text-[16px] font-semibold leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-[14px] text-muted-foreground">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {group.points ? (
                <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-5 text-[13.5px]">
                  {group.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 flex-none" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}