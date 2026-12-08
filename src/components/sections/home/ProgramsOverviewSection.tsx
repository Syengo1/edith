// src/components/sections/home/ProgramsOverviewSection.tsx
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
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
import type { ProgramProject } from "@/types/domain";

interface ProgramsOverviewSectionProps {
  programs: ProgramProject[];
}

const CATEGORY_LABELS: Record<ProgramProject["category"], string> = {
  "flagship-project": "Flagship Project",
  "vocational-training": "Skills & Training",
  "resource-distribution": "Resource Support",
  advocacy: "Community Advocacy",
};

export function ProgramsOverviewSection({
  programs,
}: ProgramsOverviewSectionProps) {
  // Show core non-flagship programs here since the flagship project has its own spotlight above
  const communityPrograms = programs.filter(
    (program) => program.category !== "flagship-project"
  );

  return (
    <section
      aria-labelledby="programs-overview-heading"
      className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-wider text-brand-green uppercase">
            Community Initiatives
          </p>
          <h2
            id="programs-overview-heading"
            className="font-display text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl"
          >
            Core Foundation Programs
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Practical, locally anchored programs equipping women, youth, and
            persons with disabilities for dignity and self-reliance.
          </p>
        </div>

        <Link
          href="/programs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cerulean transition-colors hover:text-brand-navy"
        >
          View all programs
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Reveal>

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {communityPrograms.map((program) => (
          <StaggerItem key={program.id}>
            <Card className="group flex h-full flex-col justify-between border-border/85 transition-all duration-300 hover:-translate-y-1 hover:border-brand-cerulean/40 hover:shadow-md">
              <div>
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant="secondary"
                      className="rounded-full bg-brand-cerulean-light/70 text-xs font-semibold text-brand-navy"
                    >
                      {CATEGORY_LABELS[program.category]}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {program.location.county}
                    </span>
                  </div>

                  <CardTitle className="font-display text-xl leading-snug text-brand-navy group-hover:text-brand-cerulean">
                    <Link
                      href={`/programs/${program.slug}`}
                      className="focus-visible:outline-none"
                    >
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
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cerulean transition-colors group-hover:text-brand-navy"
                >
                  Learn more
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </CardFooter>
            </Card>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}