// src/app/(marketing)/impact/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, Quote } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CORE_IMPACT_OUTCOMES,
  IMPACT_ASSESSMENT_FRAMEWORK,
} from "@/content/impact";
import { foundationRepository } from "@/lib/repositories";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "How the Edith Nyenze Foundation measures outcomes across mobility, quality of life, economic empowerment, and social inclusion.",
};

export default async function ImpactPage() {
  const [metrics, testimonials, partners] = await Promise.all([
    foundationRepository.getFeaturedMetrics(),
    foundationRepository.getTestimonials(),
    foundationRepository.getPartners(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Measurable Accountability"
        title="Our Impact & Assessment Framework"
        description="We evaluate every flagship initiative through baseline and end-line community surveys to confirm lasting gains in mobility, independence, and livelihoods."
        breadcrumbs={[{ label: "Impact" }]}
      />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Metrics Band */}
        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => {
            const isCalendarYear =
              metric.value >= 1900 && metric.value <= 2100 && !metric.unit;

            return (
              <StaggerItem key={metric.id}>
                <Card className="h-full border-border/85">
                  <CardHeader className="pb-2">
                    <p className="text-xs font-semibold tracking-wider text-brand-cerulean uppercase">
                      {metric.label}
                    </p>
                    <p className="font-display text-4xl font-bold text-brand-navy tabular-nums">
                      <Counter
                        value={metric.value}
                        suffix={metric.suffix}
                        formatThousands={!isCalendarYear}
                      />
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {metric.context}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Four Documented Outcomes */}
        <section aria-labelledby="outcomes-heading" className="space-y-8">
          <Reveal className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-brand-green uppercase">
              Quantifiable Change
            </p>
            <h2
              id="outcomes-heading"
              className="font-display text-2xl font-semibold text-brand-navy sm:text-3xl"
            >
              Four Core Outcomes Across Beneficiaries
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_IMPACT_OUTCOMES.map((outcome, index) => (
              <StaggerItem key={outcome.id}>
                <Card className="h-full border-border/85">
                  <CardHeader className="space-y-2">
                    <span className="font-mono text-xs font-semibold text-brand-cerulean">
                      0{index + 1}
                    </span>
                    <CardTitle className="font-display text-xl text-brand-navy">
                      {outcome.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {outcome.description}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* Baseline & End-Line Assessment Framework */}
        <Reveal className="rounded-3xl bg-brand-navy p-8 text-white sm:p-10">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-gold uppercase">
            <ClipboardCheck className="size-4" aria-hidden="true" />
            Evidence-Driven Delivery
          </div>
          <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
            {IMPACT_ASSESSMENT_FRAMEWORK.title}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base">
            {IMPACT_ASSESSMENT_FRAMEWORK.summary}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/12 bg-white/6 p-6">
              <h3 className="text-xs font-semibold tracking-wider text-brand-cerulean-light uppercase">
                How We Assess
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/85">
                {IMPACT_ASSESSMENT_FRAMEWORK.methodology.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-brand-green"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/6 p-6">
              <h3 className="text-xs font-semibold tracking-wider text-brand-gold uppercase">
                Key Indicators Tracked
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/85">
                {IMPACT_ASSESSMENT_FRAMEWORK.trackedIndicators.map(
                  (indicator) => (
                    <li key={indicator} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-brand-gold"
                        aria-hidden="true"
                      />
                      <span>{indicator}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
            <p className="text-xs text-white/70">
              Key implementing partners:{" "}
              <span className="font-semibold text-white">
                {partners.map((p) => p.name).join(" • ")}
              </span>
            </p>
            <Link
              href="/programs/wheelchair-donation-project"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold hover:text-white"
            >
              Read Wheelchair Project Case Study
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Verified Testimonials (renders automatically once populated in src/content/impact.ts) */}
        {testimonials.length > 0 && (
          <section aria-labelledby="testimonials-heading" className="space-y-6">
            <h2
              id="testimonials-heading"
              className="font-display text-2xl font-semibold text-brand-navy sm:text-3xl"
            >
              Voices from the Community
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {testimonials.map((item) => (
                <Card key={item.id} className="border-border/85">
                  <CardContent className="space-y-4 pt-6">
                    <Quote
                      className="size-6 text-brand-cerulean/50"
                      aria-hidden="true"
                    />
                    <blockquote className="text-sm leading-relaxed text-foreground">
                      “{item.quote}”
                    </blockquote>
                    <div className="text-xs text-muted-foreground">
                      <p className="font-semibold text-brand-navy">
                        {item.authorName}
                      </p>
                      <p>
                        {item.authorRole}
                        {item.location ? ` • ${item.location}` : ""}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}