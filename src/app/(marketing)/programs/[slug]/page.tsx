// src/app/(marketing)/programs/[slug]/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Handshake,
  Heart,
  MapPin,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SITE_MEDIA, type PhotoSlotConfig } from "@/content/media";
import { foundationRepository } from "@/lib/repositories";
import type { ProgramProject } from "@/types/domain";

interface ProgramDetailPageProps {
  params: Promise<{ slug: string }>;
}

function getProgramMediaSlot(program: ProgramProject): PhotoSlotConfig {
  if (program.coverImage) {
    return {
      asset: program.coverImage,
      fallbackLabel: program.shortTitle,
      fallbackCaption: program.summary,
      locationTag: program.location.constituency
        ? `${program.location.constituency}, ${program.location.county}`
        : program.location.county,
    };
  }

  switch (program.slug) {
    case "wheelchair-donation-project":
      return SITE_MEDIA.wheelchairFlagship;
    case "inclusive-vocational-training":
      return SITE_MEDIA.vocationalProgram;
    case "resource-distribution-initiatives":
      return SITE_MEDIA.resourceProgram;
    case "community-advocacy-campaigns":
      return SITE_MEDIA.advocacyProgram;
    default:
      return {
        fallbackLabel: program.shortTitle,
        fallbackCaption: program.summary,
        locationTag: program.location.county,
      };
  }
}

export async function generateStaticParams() {
  const programs = await foundationRepository.getPrograms();
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: ProgramDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = await foundationRepository.getProgramBySlug(slug);

  if (!program) {
    return { title: "Program Not Found" };
  }

  return {
    title: program.title,
    description: program.summary,
  };
}

function ProgramDetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading program details">
      <div className="border-b border-border/75 bg-muted/35">
        <div className="mx-auto max-w-7xl space-y-4 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="h-6 w-36 animate-pulse rounded-full bg-muted" />
          <div className="h-10 max-w-2xl animate-pulse rounded-lg bg-muted" />
          <div className="h-5 max-w-xl animate-pulse rounded-md bg-muted" />
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-8">
          <div className="aspect-video w-full animate-pulse rounded-2xl bg-muted" />
          <div className="space-y-3">
            <div className="h-4 w-48 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
            <div className="h-4 w-11/12 animate-pulse rounded bg-muted" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />
          </div>
        </div>
        <div className="space-y-4 lg:col-span-4">
          <div className="h-44 animate-pulse rounded-2xl bg-muted" />
          <div className="h-36 animate-pulse rounded-2xl bg-muted" />
        </div>
      </div>
    </div>
  );
}

async function ProgramDetailContent({ params }: ProgramDetailPageProps) {
  const { slug } = await params;
  const [program, allPartners] = await Promise.all([
    foundationRepository.getProgramBySlug(slug),
    foundationRepository.getPartners(),
  ]);

  if (!program) {
    notFound();
  }

  const programPartners = allPartners.filter((partner) =>
    program.partnerSlugs.includes(partner.slug)
  );

  const locationLabel = program.location.constituency
    ? `${program.location.constituency}, ${program.location.county}, ${program.location.country}`
    : `${program.location.county}, ${program.location.country}`;

  const programMediaSlot = getProgramMediaSlot(program);

  return (
    <>
      <PageHeader
        eyebrow={
          program.category === "flagship-project"
            ? "Flagship Project"
            : "Foundation Program"
        }
        title={program.title}
        description={program.summary}
        breadcrumbs={[
          { label: "Programs", href: "/programs" },
          { label: program.shortTitle },
        ]}
        actions={
          <Link
            href="/donate"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-gold px-6 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold/90"
          >
            <Heart className="size-4" aria-hidden="true" />
            Support This Program
          </Link>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Primary Content Column */}
          <div className="space-y-10 lg:col-span-8">
            <Reveal className="space-y-6">
              <MediaFrame
                slot={programMediaSlot}
                aspect="16/9"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
              />

              <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-cerulean">
                <MapPin className="size-4" aria-hidden="true" />
                <span>{locationLabel}</span>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                {program.bodyParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* Objectives */}
            <Reveal className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-brand-navy">
                Project Objectives
              </h2>
              <ul className="space-y-3">
                {program.objectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex items-start gap-3 rounded-xl border border-border/80 bg-card p-4 text-sm leading-relaxed text-foreground"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-5 shrink-0 text-brand-green"
                      aria-hidden="true"
                    />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Quantifiable Outcomes */}
            {program.outcomes && program.outcomes.length > 0 && (
              <Reveal className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-brand-navy">
                  Documented Outcomes
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {program.outcomes.map((outcome) => (
                    <Card key={outcome.id} className="border-border/85">
                      <CardHeader className="pb-2">
                        <CardTitle className="font-display text-lg text-brand-navy">
                          {outcome.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {outcome.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </Reveal>
            )}

            {/* Assessment Framework */}
            {program.assessmentFramework && (
              <Reveal className="rounded-2xl border border-brand-cerulean/25 bg-brand-cerulean-light/35 p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-cerulean uppercase">
                  <ClipboardCheck className="size-4" aria-hidden="true" />
                  Accountability &amp; Measurement
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold text-brand-navy">
                  {program.assessmentFramework.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {program.assessmentFramework.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wider text-brand-navy uppercase">
                      Methodology
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm text-muted-foreground">
                      {program.assessmentFramework.methodology.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-cerulean"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold tracking-wider text-brand-navy uppercase">
                      Tracked Indicators
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm text-muted-foreground">
                      {program.assessmentFramework.trackedIndicators.map(
                        (indicator) => (
                          <li key={indicator} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-green"
                            />
                            <span>{indicator}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              </Reveal>
            )}

            <div className="pt-2">
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cerulean hover:text-brand-navy"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to all programs
              </Link>
            </div>
          </div>

          {/* Sidebar Column */}
          <aside className="space-y-6 lg:col-span-4">
            {program.metrics.length > 0 && (
              <Card className="border-border/85">
                <CardHeader>
                  <CardTitle className="font-display text-lg text-brand-navy">
                    Key Figures
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {program.metrics.map((metric) => (
                    <div
                      key={metric.id}
                      className="rounded-xl bg-muted/60 p-4"
                    >
                      <p className="text-xs font-semibold text-brand-cerulean uppercase">
                        {metric.label}
                      </p>
                      <p className="mt-1 font-display text-3xl font-bold text-brand-navy tabular-nums">
                        {metric.value.toLocaleString("en-KE")}
                        {metric.suffix}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {metric.context}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {programPartners.length > 0 && (
              <Card className="border-border/85">
                <CardHeader>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-green uppercase">
                    <Handshake className="size-4" aria-hidden="true" />
                    Partners
                  </div>
                  <CardTitle className="font-display text-lg text-brand-navy">
                    Collaborating Institutions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {programPartners.map((partner) => (
                    <div
                      key={partner.id}
                      className="rounded-xl border border-border/75 p-3.5"
                    >
                      <p className="text-sm font-semibold text-brand-navy">
                        {partner.name}
                      </p>
                      {partner.role && (
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {partner.role}
                        </p>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            <Card className="border-brand-navy/15 bg-brand-navy text-white">
              <CardHeader>
                <Badge className="w-fit rounded-full bg-brand-gold text-xs font-semibold text-brand-navy hover:bg-brand-gold">
                  Get Involved
                </Badge>
                <CardTitle className="font-display text-xl text-white">
                  Help Expand This Initiative
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-white/80">
                  Partner with us or contribute directly via M-PESA Paybill to
                  reach more households.
                </p>
                <div className="flex flex-col gap-2.5">
                  <Link
                    href="/donate"
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-brand-gold px-4 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold/90"
                  >
                    Donate via M-PESA
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex h-10 w-full items-center justify-center rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
                  >
                    Partner With Us
                  </Link>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </>
  );
}

export default function ProgramDetailPage({ params }: ProgramDetailPageProps) {
  return (
    <Suspense fallback={<ProgramDetailSkeleton />}>
      <ProgramDetailContent params={params} />
    </Suspense>
  );
}