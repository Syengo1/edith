// src/components/sections/home/HeroSection.tsx
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Heart,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SITE_MEDIA } from "@/content/media";
import type { OrganizationProfile, ProgramProject } from "@/types/domain";

interface HeroSectionProps {
  organization: OrganizationProfile;
  flagshipProgram?: ProgramProject;
}

export function HeroSection({
  organization,
  flagshipProgram,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-brand-cerulean-light/45 via-background to-background">
      {/* Decorative atmospheric accents derived from logo palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-brand-cerulean/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-brand-green/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Editorial Narrative */}
          <div className="space-y-7 lg:col-span-7">
            <Reveal y={16}>
              <Badge className="gap-2 rounded-full border border-brand-cerulean/20 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-brand-navy shadow-xs hover:bg-white">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-brand-green"
                />
                Established {organization.foundedYear} • {organization.country}
              </Badge>
            </Reveal>

            <Reveal delay={0.06} y={20}>
              <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-brand-navy sm:text-5xl lg:text-6xl">
                Bridging the gap between{" "}
                <span className="text-brand-cerulean">vulnerability</span> and{" "}
                <span className="underline decoration-brand-gold decoration-4 underline-offset-8">
                  opportunity
                </span>
                .
              </h1>
            </Reveal>

            <Reveal delay={0.12} y={20}>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {organization.mission}
              </p>
            </Reveal>

            <Reveal delay={0.18} y={16}>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/donate"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-gold px-7 text-sm font-semibold text-brand-navy shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Heart
                    className="size-4 fill-brand-navy/15"
                    aria-hidden="true"
                  />
                  Donate via M-PESA
                </Link>

                <Link
                  href="/programs"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-white px-7 text-sm font-semibold text-brand-navy transition-all hover:border-brand-cerulean hover:text-brand-cerulean focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Explore Programs
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.24} y={12}>
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs font-medium text-muted-foreground sm:text-sm">
                <li className="inline-flex items-center gap-2">
                  <Users
                    className="size-4 text-brand-cerulean"
                    aria-hidden="true"
                  />
                  Women, Youth &amp; Persons with Disabilities
                </li>
                <li className="inline-flex items-center gap-2">
                  <ShieldCheck
                    className="size-4 text-brand-green"
                    aria-hidden="true"
                  />
                  Community-Driven &amp; Measurable Impact
                </li>
              </ul>
            </Reveal>
          </div>

          {/* Right Visual Stack: Community Photo Slot + Vision & Flagship Card */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal delay={0.1} y={20}>
              <MediaFrame
                slot={SITE_MEDIA.homeHero}
                aspect="16/10"
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="shadow-md shadow-brand-navy/8"
              />
            </Reveal>

            <Reveal delay={0.16} y={24}>
              <div className="relative rounded-3xl border border-brand-navy/10 bg-brand-navy p-7 text-white shadow-xl shadow-brand-navy/12 sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-gradient-to-r from-brand-cerulean via-brand-green to-brand-gold"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-gold">
                    <Compass className="size-3.5" aria-hidden="true" />
                    Our Vision
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-white/65">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    Karen, Nairobi &amp; Kitui West
                  </span>
                </div>

                <blockquote className="mt-5 font-display text-lg leading-relaxed text-white/95 sm:text-xl">
                  “{organization.vision}”
                </blockquote>

                {flagshipProgram && (
                  <div className="mt-6 rounded-2xl border border-white/12 bg-white/6 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wider text-brand-cerulean-light uppercase">
                        Flagship Initiative
                      </span>
                      <span className="rounded-full bg-brand-green/25 px-2.5 py-0.5 text-[11px] font-semibold text-brand-green-soft">
                        Active
                      </span>
                    </div>

                    <p className="mt-2 font-display text-base font-semibold text-white">
                      {flagshipProgram.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                      300 mobility aids secured with Hope Mobility &amp; NCPWD,
                      building on 221 beneficiaries reached previously.
                    </p>

                    <Link
                      href={`/programs/${flagshipProgram.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold transition-colors hover:text-white"
                    >
                      Read project overview
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}