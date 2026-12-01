"use server";

import { Resend } from "resend";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  values?: { name: string; email: string; service: string; details: string };
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Hidden field only bots fill in
  if (formData.get("company_website")) {
    return { status: "success", message: "Thanks. I will reply within a few hours." };
  }

  const values = {
    name: String(formData.get("name") ?? "").trim().slice(0, 100),
    email: String(formData.get("email") ?? "").trim().slice(0, 150),
    service: String(formData.get("service") ?? "").trim().slice(0, 100),
    details: String(formData.get("details") ?? "").trim().slice(0, 3000),
  };

  if (!values.name || !emailPattern.test(values.email) || values.details.length < 10) {
    return {
      status: "error",
      message: "Please add your name, a valid email and a few details about the project.",
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error("Contact form: missing RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL");
    return {
      status: "error",
      message: "The form is not set up yet. Please email me directly.",
      values,
    };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: values.email,
    subject: `New enquiry: ${values.service || "General"} (${values.name})`,
    text: [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Service: ${values.service || "Not selected"}`,
      "",
      values.details,
    ].join("\n"),
  });

  if (error) {
    console.error("Resend error:", error);
    return {
      status: "error",
      message: "Something went wrong while sending. Please try again or email me directly.",
      values,
    };
  }

  return { status: "success", message: "Thanks. I will reply within a few hours." };
}