// src/components/sections/home/LatestNewsAndCtaSection.tsx
import Link from "next/link";
import { ArrowRight, Calendar, Heart, MapPin, Smartphone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import type { MpesaPaybillChannel, NewsArticle } from "@/types/domain";

interface LatestNewsAndCtaSectionProps {
  articles: NewsArticle[];
  mpesaChannel?: MpesaPaybillChannel;
}

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-KE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function LatestNewsAndCtaSection({
  articles,
  mpesaChannel,
}: LatestNewsAndCtaSectionProps) {
  const latestArticle = articles[0];

  return (
    <section className="border-t border-border/70 bg-muted/45 py-18 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {/* Latest Foundation Update */}
        {latestArticle && (
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-wider text-brand-cerulean uppercase">
                  Field Updates
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-brand-navy">
                  Latest from the Foundation
                </h2>
              </div>

              <Link
                href="/news"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cerulean hover:text-brand-navy"
              >
                All updates
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <article className="mt-7 rounded-3xl border border-border/85 bg-card p-6 shadow-xs transition-shadow hover:shadow-md sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <Badge className="rounded-full bg-brand-green-soft font-semibold text-brand-green hover:bg-brand-green-soft">
                  Partnership Update
                </Badge>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5" aria-hidden="true" />
                  <time dateTime={latestArticle.publishedAt}>
                    {formatDate(latestArticle.publishedAt)}
                  </time>
                </span>
                {latestArticle.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {latestArticle.location}
                  </span>
                )}
              </div>

              <h3 className="mt-4 max-w-3xl font-display text-2xl font-semibold text-brand-navy">
                <Link
                  href={`/news/${latestArticle.slug}`}
                  className="transition-colors hover:text-brand-cerulean"
                >
                  {latestArticle.title}
                </Link>
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {latestArticle.excerpt}
              </p>

              <Link
                href={`/news/${latestArticle.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cerulean hover:text-brand-navy"
              >
                Read full update
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          </Reveal>
        )}

        {/* High-Contrast Donation Call to Action */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-cerulean via-brand-navy to-brand-navy p-8 text-white shadow-xl sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl"
            />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1 text-xs font-semibold text-brand-gold">
                  <Heart className="size-3.5" aria-hidden="true" />
                  Support Sustainable Empowerment
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Your contribution is a lifeline toward independence.
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                  Every gift supports mobility aids, vocational training,
                  advocacy, and inclusive community programs across Kenya.
                </p>
              </div>

              <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
                {mpesaChannel && (
                  <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-black/25 p-5 backdrop-blur-xs">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-green-soft">
                      <Smartphone className="size-4" aria-hidden="true" />
                      Lipa na M-PESA • Paybill
                    </div>
                    <dl className="mt-3 space-y-1.5 text-sm">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-white/70">Business No.</dt>
                        <dd className="font-mono font-bold text-brand-gold tabular-nums">
                          {mpesaChannel.businessNumber}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-white/70">Account No.</dt>
                        <dd className="font-mono font-bold text-white tabular-nums">
                          {mpesaChannel.accountNumber}
                        </dd>
                      </div>
                    </dl>
                  </div>
                )}

                <div className="flex w-full max-w-sm flex-wrap gap-3">
                  <Link
                    href="/donate"
                    className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand-gold px-6 text-sm font-semibold text-brand-navy shadow-sm transition-colors hover:bg-brand-gold/90"
                  >
                    Step-by-Step M-PESA Guide
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}