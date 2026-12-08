// src/app/(marketing)/contact/page.tsx
import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { foundationRepository } from "@/lib/repositories";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach the Edith Nyenze Foundation office at Marist Lane, Karen, Nairobi, Kenya via phone, email, or official social channels.",
};

export default async function ContactPage() {
  const organization = await foundationRepository.getOrganization();

  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact the Foundation"
        description="Whether you want to partner on community programs, refer a mobility aid beneficiary, or support our work, we would love to hear from you."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Contact Information Sidebar */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <Card className="border-border/85">
                <CardHeader>
                  <CardTitle className="font-display text-xl text-brand-navy">
                    Official Contact Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-cerulean-light text-brand-cerulean">
                      <MapPin className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-navy">Office Address</p>
                      <p className="mt-0.5 text-muted-foreground">
                        {organization.contact.addressLine},{" "}
                        {organization.contact.city},{" "}
                        {organization.contact.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green">
                      <Phone className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-navy">Telephone</p>
                      <div className="mt-0.5 flex flex-col gap-1 text-muted-foreground">
                        {organization.contact.phones.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/\s+/g, "")}`}
                            className="transition-colors hover:text-brand-cerulean"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-gold-soft text-brand-navy">
                      <Mail className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-navy">Email</p>
                      <a
                        href={`mailto:${organization.contact.email}`}
                        className="mt-0.5 block break-all text-muted-foreground transition-colors hover:text-brand-cerulean"
                      >
                        {organization.contact.email}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.1}>
              <Card className="border-border/85 bg-muted/40">
                <CardHeader>
                  <CardTitle className="font-display text-lg text-brand-navy">
                    Official Social Channels
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5">
                  {organization.socials.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-border/80 bg-card px-4 py-3 text-sm font-medium text-brand-navy transition-colors hover:border-brand-cerulean hover:text-brand-cerulean"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </CardContent>
              </Card>
            </Reveal>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <ContactForm recipientEmail={organization.contact.email} />
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}