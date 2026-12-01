"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { services } from "@/data/services";

const initialState: ContactState = { status: "idle", message: "" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);
  const v = state.values;

  return (
    <form
      action={formAction}
      className="flex min-w-0 flex-col gap-5 rounded-lg border border-border bg-card p-7"
    >
      {/* Spam trap: real visitors never see or fill this */}
            <input
        type="text"
        name="hp_verify_x7"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="flex flex-wrap gap-4">
        <div className="flex min-w-45 flex-1 flex-col gap-1.5">
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            name="name"
            required
            maxLength={100}
            placeholder="Alex Morgan"
            defaultValue={v?.name}
          />
        </div>
        <div className="flex min-w-45 flex-1 flex-col gap-1.5">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            maxLength={150}
            placeholder="alex@company.com"
            defaultValue={v?.email}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="service">What do you need?</Label>
        <select
          id="service"
          name="service"
          defaultValue={v?.service ?? ""}
          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.title} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="details">Project details</Label>
        <Textarea
          id="details"
          name="details"
          rows={5}
          required
          minLength={10}
          maxLength={3000}
          placeholder="Share the industry, location, job titles and list size you have in mind."
          defaultValue={v?.details}
        />
      </div>

      <div className="flex flex-col items-start gap-3">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Sending…" : "Send message ↗"}
        </Button>

        <p
          role="status"
          aria-live="polite"
          className={
            state.status === "success"
              ? "text-sm font-medium text-success-foreground"
              : state.status === "error"
                ? "text-sm font-medium text-destructive"
                : "text-[12.5px] text-muted-foreground"
          }
        >
          {state.message || "No account or payment details needed."}
        </p>
      </div>
    </form>
  );
}