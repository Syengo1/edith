// src/app/(marketing)/donate/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Mail, Phone, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { MpesaPaybillCard } from "@/components/sections/donate/MpesaPaybillCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { foundationRepository } from "@/lib/repositories";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support the Edith Nyenze Foundation via M-PESA Paybill (Business No. 400200, Account No. 01100417905001) to empower women, youth, and persons with disabilities in Kenya.",
};

export default async function DonatePage() {
  const [donationContent, organization] = await Promise.all([
    foundationRepository.getDonationContent(),
    foundationRepository.getOrganization(),
  ]);

  const mpesaChannel = donationContent.channels.find(
    (channel) => channel.type === "mpesa-paybill"
  );

  return (
    <>
      <PageHeader
        eyebrow="Make a Difference"
        title={donationContent.headline}
        description={donationContent.closingCallout}
        breadcrumbs={[{ label: "Donate" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Primary M-PESA Interactive Card */}
          <div className="lg:col-span-7">
            <Reveal>
              {mpesaChannel && (
                <MpesaPaybillCard
                  channel={mpesaChannel}
                  impactTiers={donationContent.impactTiers}
                />
              )}
            </Reveal>
          </div>

          {/* Context, Accountability & Direct Contact */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={0.08}>
              <Card className="border-border/85">
                <CardHeader>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-cerulean uppercase">
                    <Heart className="size-4" aria-hidden="true" />
                    Why Your Gift Matters
                  </div>
                  <CardTitle className="font-display text-xl text-brand-navy">
                    Empowerment Over Dependency
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                  {donationContent.introParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.14}>
              <Card className="border-border/85">
                <CardHeader>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-green uppercase">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                    Giving Questions
                  </div>
                  <CardTitle className="font-display text-lg text-brand-navy">
                    Frequently Asked Questions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion className="w-full">
                    <AccordionItem value="verify-recipient">
                      <AccordionTrigger className="text-left text-sm font-semibold text-brand-navy">
                        How do I confirm my M-PESA transfer is going to the right account?
                      </AccordionTrigger>
                      <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                        After entering Business Number{" "}
                        <strong className="font-mono text-foreground">
                          {mpesaChannel?.businessNumber}
                        </strong>{" "}
                        and Account Number{" "}
                        <strong className="font-mono text-foreground">
                          {mpesaChannel?.accountNumber}
                        </strong>
                        , verify that the confirmation prompt displays{" "}
                        <strong className="text-foreground">
                          {mpesaChannel?.recipientName}
                        </strong>{" "}
                        before approving.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="in-kind">
                      <AccordionTrigger className="text-left text-sm font-semibold text-brand-navy">
                        Can organizations donate wheelchairs or partner in kind?
                      </AccordionTrigger>
                      <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                        Yes. We actively partner with institutions and donors on
                        mobility aids, educational supplies, and vocational
                        training sponsorships. Reach out via our{" "}
                        <Link
                          href="/contact"
                          className="font-semibold text-brand-cerulean underline underline-offset-4"
                        >
                          Contact page
                        </Link>{" "}
                        to coordinate directly.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="receipt">
                      <AccordionTrigger className="text-left text-sm font-semibold text-brand-navy">
                        Need an official donation receipt or institutional details?
                      </AccordionTrigger>
                      <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                        Email your M-PESA transaction confirmation code to{" "}
                        <a
                          href={`mailto:${organization.contact.email}`}
                          className="font-semibold text-brand-cerulean underline underline-offset-4"
                        >
                          {organization.contact.email}
                        </a>{" "}
                        and our team will follow up.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="rounded-2xl border border-border/85 bg-muted/50 p-5 text-sm">
                <p className="font-semibold text-brand-navy">
                  Need assistance with a donation?
                </p>
                <div className="mt-3 space-y-2 text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <Phone
                      className="size-4 text-brand-cerulean"
                      aria-hidden="true"
                    />
                    <span>{organization.contact.phones.join(" / ")}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail
                      className="size-4 text-brand-cerulean"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${organization.contact.email}`}
                      className="hover:text-brand-cerulean"
                    >
                      {organization.contact.email}
                    </a>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}