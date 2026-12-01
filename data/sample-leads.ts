export type Lead = {
  company: string;
  role: string;
  email: string;
  status: "Verified" | "Checking";
};

export const sampleLeads: Lead[] = [
  { company: "Northstar Studio", role: "Founder", email: "j•••@northstar.co", status: "Verified" },
  { company: "Oak & Harbor", role: "Marketing lead", email: "m•••@oakharbor.com", status: "Verified" },
  { company: "Fieldwork Labs", role: "CEO", email: "a•••@fieldwork.io", status: "Checking" },
  { company: "Brightpath Co.", role: "Director", email: "s•••@brightpath.au", status: "Verified" },
];