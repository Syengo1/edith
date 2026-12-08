// src/components/sections/home/FlagshipSpotlightSection.tsx
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Handshake,
  MapPin,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SITE_MEDIA } from "@/content/media";
import type { Partner, ProgramProject } from "@/types/domain";

interface FlagshipSpotlightSectionProps {
  program: ProgramProject;
  partners: Partner[];
}

export function FlagshipSpotlightSection({
  program,
  partners,
}: FlagshipSpotlightSectionProps) {
  const programPartners = partners.filter((partner) =>
    program.partnerSlugs.includes(partner.slug)
  );

  return (
    <section
      aria-labelledby="flagship-project-heading"
      className="bg-brand-navy py-18 text-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Column */}
          <Reveal className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="rounded-full bg-brand-gold px-3.5 py-1 text-xs font-semibold text-brand-navy hover:bg-brand-gold">
                Flagship Project Spotlight
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75">
                <MapPin
                  className="size-3.5 text-brand-cerulean"
                  aria-hidden="true"
                />
                {program.location.constituency
                  ? `${program.location.constituency}, ${program.location.county}`
                  : program.location.county}
              </span>
            </div>

            <h2
              id="flagship-project-heading"
              className="font-display text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl"
            >
              {program.title}
            </h2>

            <div className="space-y-4 text-sm leading-relaxed text-white/80 sm:text-base">
              {program.bodyParagraphs.slice(0, 2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Project Objectives */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-semibold tracking-wider text-brand-gold uppercase">
                Project Objectives
              </h3>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {program.objectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs leading-relaxed text-white/85 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-brand-green"
                      aria-hidden="true"
                    />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/programs/${program.slug}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-cerulean px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-cerulean/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                Explore Full Case Study
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>

              <Link
                href="/impact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
              >
                Impact Framework
              </Link>
            </div>
          </Reveal>

          {/* Right Media, Outcomes & Partners Panel */}
          <Reveal delay={0.12} className="space-y-6 lg:col-span-5">
            <MediaFrame
              slot={SITE_MEDIA.wheelchairFlagship}
              aspect="16/10"
              tone="dark"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />

            {/* Measurable Outcomes Grid */}
            {program.outcomes && program.outcomes.length > 0 && (
              <div className="rounded-3xl border border-white/12 bg-white/6 p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-cerulean-light uppercase">
                  <ClipboardCheck className="size-4" aria-hidden="true" />
                  Documented Outcomes
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {program.outcomes.map((outcome) => (
                    <div
                      key={outcome.id}
                      className="rounded-2xl border border-white/10 bg-black/20 p-4"
                    >
                      <h3 className="font-display text-base font-semibold text-white">
                        {outcome.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">
                        {outcome.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Program Partners */}
            {programPartners.length > 0 && (
              <div className="rounded-2xl border border-white/12 bg-white/5 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-gold uppercase">
                  <Handshake className="size-4" aria-hidden="true" />
                  In Partnership With
                </div>
                <ul className="mt-3.5 space-y-2.5">
                  {programPartners.map((partner) => (
                    <li
                      key={partner.id}
                      className="flex flex-col rounded-xl bg-white/5 px-3.5 py-2.5"
                    >
                      <span className="text-sm font-semibold text-white">
                        {partner.name}
                      </span>
                      {partner.role && (
                        <span className="text-xs text-white/65">
                          {partner.role}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}