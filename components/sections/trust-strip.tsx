import { FileSpreadsheet, Gift, Globe, Lock, ShieldCheck } from "lucide-react";

const points = [
  { icon: ShieldCheck, title: "Checked by hand", body: "Emails go through Hunter and Tomba.io, then I review them." },
  { icon: FileSpreadsheet, title: "Ready-to-use files", body: "Excel, CSV or Google Sheets with labelled columns." },
  { icon: Gift, title: "Free sample first", body: "10 to 20 real rows from a similar project." },
  { icon: Lock, title: "NDA on request", body: "Your brief and your lists stay private." },
  { icon: Globe, title: "Five markets", body: "USA, UK, Australia, Canada and UAE." },
];

export function TrustStrip() {
  return (
    <section aria-label="Why work with me" className="border-b border-border bg-band">
      <ul className="mx-auto grid max-w-300 grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-x-6 gap-y-5 px-6 py-8">
        {points.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex items-start gap-3">
            <Icon className="mt-0.5 size-5 flex-none text-primary" aria-hidden="true" />
            <div className="flex flex-col gap-0.5">
              <span className="text-[14.5px] font-semibold">{title}</span>
              <span className="text-[13px] text-muted-foreground">{body}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}