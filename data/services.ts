export type ServiceItem = { icon: string; title: string; body: string };

export type ServiceGroup = {
  id: string;
  label: string;
  note: string;
  highlight: boolean;
  points?: string[];
  items: ServiceItem[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "leads",
    label: "Find sales leads",
    note: "For sales teams, agencies and local businesses.",
    highlight: false,
    items: [
      { icon: "users", title: "B2B lead generation", body: "CEOs, founders and marketing heads with emails and LinkedIn profiles." },
      { icon: "map", title: "Google Maps scraping", body: "Names, addresses, phones, emails and social links for local campaigns." },
      { icon: "mail", title: "Email list building", body: "Every address checked before delivery to protect your sender reputation." },
      { icon: "briefcase", title: "LinkedIn research", body: "Decision makers, job titles and company details from Sales Navigator." },
    ],
  },
  {
    id: "trace",
    label: "Find property owners",
    note: "For real estate companies, collections and legal teams.",
    highlight: true,
    points: [
      "Property owners and heirs",
      "Current address, phone and email",
      "Delivered in Excel, CSV or Google Sheets",
    ],
    items: [
      { icon: "search", title: "Skip tracing for real estate", body: "I find the current contact details of the people behind a property list." },
    ],
  },
  {
    id: "data",
    label: "Organize your data",
    note: "For teams that need clean, usable files.",
    highlight: false,
    items: [
      { icon: "table", title: "Data entry", body: "Excel and Google Sheets, entered accurately." },
      { icon: "eraser", title: "Data cleaning", body: "Remove duplicates, fix formats and fill missing fields." },
      { icon: "globe", title: "Market research", body: "Prospect lists and competitor analysis for the USA, UK, Europe and UAE." },
    ],
  },
];

// Flat list, used by the contact form dropdown
export const services: ServiceItem[] = serviceGroups.flatMap((g) => g.items);