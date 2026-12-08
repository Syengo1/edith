// src/app/(marketing)/about/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Handshake,
  Heart,
  Target,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SITE_MEDIA } from "@/content/media";
import { foundationRepository } from "@/lib/repositories";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded and incorporated in Kenya in 2021, the Edith Nyenze Foundation empowers women, youth, persons with disabilities, and vulnerable communities.",
};

export default async function AboutPage() {
  const [organization, focusAreas, partners] = await Promise.all([
    foundationRepository.getOrganization(),
    foundationRepository.getFocusAreas(),
    foundationRepository.getPartners(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={`Incorporated ${organization.foundedYear} • ${organization.country}`}
        title="About the Edith Nyenze Foundation"
        description={organization.tagline}
        breadcrumbs={[{ label: "About Us" }]}
        actions={
          <>
            <Link
              href="/programs"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-cerulean px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-cerulean/90"
            >
              Explore Programs
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/donate"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-gold px-6 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold/90"
            >
              <Heart className="size-4" aria-hidden="true" />
              Support Our Work
            </Link>
          </>
        }
      />

      {/* Foundation Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-brand-navy sm:text-3xl">
              Who We Are
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              {organization.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2">
              <MediaFrame
                slot={SITE_MEDIA.aboutCommunity}
                aspect="16/9"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          </Reveal>

          {/* Vision & Mission Cards */}
          <div className="space-y-5 lg:col-span-5">
            <Reveal delay={0.08}>
              <Card className="border-brand-cerulean/25 bg-brand-navy text-white">
                <CardHeader className="pb-2">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-gold uppercase">
                    <Compass className="size-4" aria-hidden="true" />
                    Our Vision
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="font-display text-lg leading-relaxed text-white/95">
                    {organization.vision}
                  </p>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.14}>
              <Card className="border-border/85 bg-card">
                <CardHeader className="pb-2">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-cerulean uppercase">
                    <Target className="size-4" aria-hidden="true" />
                    Our Mission
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {organization.mission}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Strategic Objectives */}
      <section className="border-y border-border/75 bg-muted/40 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-brand-green uppercase">
              Core Mandate
            </p>
            <h2 className="font-display text-2xl font-semibold text-brand-navy sm:text-3xl">
              Our Strategic Objectives
            </h2>
          </Reveal>

          <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {organization.objectives.map((objective) => (
              <StaggerItem key={objective.id}>
                <Card className="h-full border-border/85 bg-card">
                  <CardHeader className="space-y-3">
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-cerulean-light font-mono text-sm font-bold text-brand-cerulean">
                      0{objective.order}
                    </span>
                    <CardTitle className="font-display text-lg text-brand-navy">
                      {objective.title}
                    </CardTitle>
                  </CardHeader>
                  {objective.description && (
                    <CardContent>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {objective.description}
                      </p>
                    </CardContent>
                  )}
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Focus Areas & Partners */}
      <section className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div>
          <Reveal className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-brand-cerulean uppercase">
              Where We Focus
            </p>
            <h2 className="font-display text-2xl font-semibold text-brand-navy sm:text-3xl">
              Four Pillars of Community Empowerment
            </h2>
          </Reveal>

          <StaggerGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {focusAreas.map((area) => (
              <StaggerItem key={area.id}>
                <div className="h-full rounded-2xl border border-border/85 bg-card p-6">
                  <span className="font-mono text-xs font-semibold text-brand-cerulean">
                    0{area.order}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-brand-navy">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {area.summary}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Partners */}
        {partners.length > 0 && (
          <Reveal className="rounded-3xl border border-border/85 bg-brand-cerulean-light/35 p-8">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-cerulean uppercase">
              <Handshake className="size-4" aria-hidden="true" />
              Key Partnerships
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-brand-navy">
              Collaborating for Wider Reach
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              We work alongside disability advocacy institutions, local training
              centers, and mobility partners to deliver measurable community
              outcomes.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="rounded-2xl border border-border/80 bg-white p-5"
                >
                  <p className="font-display text-base font-semibold text-brand-navy">
                    {partner.name}
                  </p>
                  {partner.role && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {partner.role}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </section>
    </>
  );
}