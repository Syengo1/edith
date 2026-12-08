// src/app/(marketing)/programs/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { foundationRepository } from "@/lib/repositories";
import type { ProgramProject } from "@/types/domain";

export const metadata: Metadata = {
  title: "Programs & Initiatives",
  description:
    "Explore the Edith Nyenze Foundation's inclusive vocational training, wheelchair donation project, resource distribution, and community advocacy campaigns.",
};

const CATEGORY_LABELS: Record<ProgramProject["category"], string> = {
  "flagship-project": "Flagship Project",
  "vocational-training": "Vocational Training",
  "resource-distribution": "Resource Distribution",
  advocacy: "Community Advocacy",
};

export default async function ProgramsPage() {
  const programs = await foundationRepository.getPrograms();
  const flagship = programs.find(
    (program) => program.category === "flagship-project"
  );
  const otherPrograms = programs.filter(
    (program) => program.category !== "flagship-project"
  );

  return (
    <>
      <PageHeader
        eyebrow="Community-Driven Action"
        title="Our Programs & Initiatives"
        description="Practical, inclusive programs designed to equip women, youth, and persons with disabilities with mobility aids, vocational skills, and community advocacy."
        breadcrumbs={[{ label: "Programs" }]}
      />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Featured Flagship Case Study */}
        {flagship && (
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-brand-navy/15 bg-brand-navy p-8 text-white shadow-lg sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <Badge className="rounded-full bg-brand-gold px-3.5 py-1 text-xs font-semibold text-brand-navy hover:bg-brand-gold">
                  Flagship Project
                </Badge>
                <span className="inline-flex items-center gap-1.5 text-xs text-white/75">
                  <MapPin
                    className="size-3.5 text-brand-cerulean"
                    aria-hidden="true"
                  />
                  {flagship.location.constituency
                    ? `${flagship.location.constituency}, ${flagship.location.county}`
                    : flagship.location.county}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-4 lg:col-span-7">
                  <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                    {flagship.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                    {flagship.summary}
                  </p>

                  <ul className="space-y-2 pt-1 text-sm text-white/85">
                    {flagship.objectives.slice(0, 3).map((objective) => (
                      <li key={objective} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-brand-green"
                          aria-hidden="true"
                        />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href={`/programs/${flagship.slug}`}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-gold px-6 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold/90"
                    >
                      View Full Project Details
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {flagship.metrics.length > 0 && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                    {flagship.metrics.map((metric) => (
                      <div
                        key={metric.id}
                        className="rounded-2xl border border-white/12 bg-white/8 p-5"
                      >
                        <p className="text-xs font-semibold tracking-wider text-brand-cerulean-light uppercase">
                          {metric.label}
                        </p>
                        <p className="mt-1 font-display text-3xl font-bold text-white tabular-nums">
                          {metric.value.toLocaleString("en-KE")}
                          {metric.suffix}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                          {metric.context}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        )}

        {/* Core Community Programs Grid */}
        <div>
          <Reveal className="mb-8 space-y-2">
            <h2 className="font-display text-2xl font-semibold text-brand-navy sm:text-3xl">
              Core Ongoing Programs
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Sustained initiatives implemented with local institutions,
              government agencies, and civil society partners.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherPrograms.map((program) => (
              <StaggerItem key={program.id}>
                <Card className="group flex h-full flex-col justify-between border-border/85 transition-all duration-300 hover:-translate-y-1 hover:border-brand-cerulean/40 hover:shadow-md">
                  <div>
                    <CardHeader className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge
                          variant="secondary"
                          className="rounded-full bg-brand-cerulean-light/75 text-xs font-semibold text-brand-navy"
                        >
                          {CATEGORY_LABELS[program.category]}
                        </Badge>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {program.location.county}
                        </span>
                      </div>
                      <CardTitle className="font-display text-xl text-brand-navy group-hover:text-brand-cerulean">
                        <Link href={`/programs/${program.slug}`}>
                          {program.title}
                        </Link>
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {program.summary}
                      </p>
                    </CardContent>
                  </div>

                  <CardFooter className="pt-2">
                    <Link
                      href={`/programs/${program.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cerulean group-hover:text-brand-navy"
                    >
                      Read program details
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </CardFooter>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </>
  );
}