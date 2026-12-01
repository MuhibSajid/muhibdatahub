import { site } from "@/data/site";

type Enquiry = {
  name: string;
  email: string;
  service: string;
  details: string;
};

export function buildMailto({ name, email, service, details }: Enquiry) {
  const hasService = service && service !== "Select a service";
  const subject = hasService ? `Project enquiry: ${service}` : "Project enquiry";
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${hasService ? service : "-"}`,
    "",
    details,
  ].join("\n");

  return `mailto:${site.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}