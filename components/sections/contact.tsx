import { ContactForm } from "@/components/shared/contact-form";
import { SocialLinks } from "@/components/shared/social-links";
import { site } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" className="border-b border-border">
      <div className="mx-auto flex max-w-300 flex-wrap gap-12 px-6 py-20">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-5">
          <div className="flex items-center gap-2 text-[13px] font-medium text-success-foreground">
            <span className="size-2 rounded-full bg-[#2f6b4f]" />
            Replies within a few hours
          </div>
          <h2 className="text-[clamp(2.2rem,4.6vw,3.5rem)] font-bold leading-none tracking-[-0.035em]">
            Tell me what you need.
          </h2>
          <p className="max-w-105 text-[15.5px] text-muted-foreground">
            Share your brief and I will get back to you with a useful next step
            or a free sample.
          </p>

          <div className="flex max-w-105 flex-col gap-2.5 border-b border-border pb-5 text-[15px]">
            <a href={`mailto:${site.email}`} className="font-medium text-primary">
              {site.email}
            </a>
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">
              WhatsApp {site.whatsappDisplay} ↗
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-[13px] text-muted-foreground">Find me on</span>
            <SocialLinks />
          </div>
        </div>

        <div className="min-w-0 flex-[1.2_1_400px]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}