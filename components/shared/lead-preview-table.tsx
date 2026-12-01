import { sampleLeads } from "@/data/sample-leads";

export function LeadPreviewTable() {
  return (
    <div className="w-[min(500px,100%)] rounded-lg border border-border bg-card text-card-foreground shadow-xl">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 text-xs">
        <span className="flex items-center gap-2 font-semibold">
          <span className="size-1.5 rounded-full bg-[#2f6b4f]" />
          Lead list preview
        </span>
        <span className="font-mono text-muted-foreground">SAMPLE_01.CSV</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-110 border-collapse text-[12.5px]">
          <thead>
            <tr className="text-left text-muted-foreground">
              <th className="px-4 py-2 font-medium">Company</th>
              <th className="px-2 py-2 font-medium">Role</th>
              <th className="px-2 py-2 font-medium">Email</th>
              <th className="py-2 pl-2 pr-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {sampleLeads.map((lead) => (
              <tr key={lead.company} className="border-t border-border">
                <td className="px-4 py-2.5 font-medium">{lead.company}</td>
                <td className="px-2 py-2.5 text-muted-foreground">{lead.role}</td>
                <td className="px-2 py-2.5 font-mono text-[11.5px] text-muted-foreground">
                  {lead.email}
                </td>
                <td className="py-2.5 pl-2 pr-4">
                  <span
                    className={
                      lead.status === "Verified"
                        ? "inline-block rounded-full bg-success px-2.5 py-0.5 text-[11.5px] font-medium text-success-foreground"
                        : "inline-block rounded-full bg-accent px-2.5 py-0.5 text-[11.5px] font-medium text-accent-foreground"
                    }
                  >
                    {lead.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-border px-4 py-2.5 font-mono text-[11.5px] text-muted-foreground">
        4 example rows · CSV · ready
      </div>
    </div>
  );
}