// src/app/(marketing)/news/[slug]/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, MapPin } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { foundationRepository } from "@/lib/repositories";

interface NewsArticlePageProps {
  params: Promise<{ slug: string }>;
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

export async function generateStaticParams() {
  const articles = await foundationRepository.getNewsArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: NewsArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await foundationRepository.getNewsArticleBySlug(slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

function NewsArticleSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading article">
      <div className="border-b border-border/75 bg-muted/35">
        <div className="mx-auto max-w-7xl space-y-4 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="h-6 w-36 animate-pulse rounded-full bg-muted" />
          <div className="h-10 max-w-2xl animate-pulse rounded-lg bg-muted" />
          <div className="h-5 max-w-xl animate-pulse rounded-md bg-muted" />
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-5 px-4 py-14 sm:px-6 lg:px-8">
        <div className="h-4 w-56 animate-pulse rounded bg-muted" />
        <div className="space-y-3 pt-2">
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-11/12 animate-pulse rounded bg-muted" />
          <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />
        </div>
      </div>
    </div>
  );
}

async function NewsArticleContent({ params }: NewsArticlePageProps) {
  const { slug } = await params;
  const article = await foundationRepository.getNewsArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedProgram = article.relatedProgramSlug
    ? await foundationRepository.getProgramBySlug(article.relatedProgramSlug)
    : null;

  return (
    <>
      <PageHeader
        eyebrow="Foundation Update"
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "News", href: "/news" },
          { label: "Article" },
        ]}
      />

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal className="space-y-8">
          <div className="flex flex-wrap items-center gap-4 border-b border-border pb-5 text-xs font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Calendar
                className="size-4 text-brand-cerulean"
                aria-hidden="true"
              />
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt)}
              </time>
            </span>
            {article.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="size-4 text-brand-green"
                  aria-hidden="true"
                />
                {article.location}
              </span>
            )}
          </div>

          <div className="space-y-5 text-base leading-relaxed text-foreground/90">
            {article.bodyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {relatedProgram && (
            <div className="rounded-2xl border border-brand-cerulean/25 bg-brand-cerulean-light/35 p-6">
              <p className="text-xs font-semibold tracking-wider text-brand-cerulean uppercase">
                Related Initiative
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-brand-navy">
                {relatedProgram.title}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {relatedProgram.summary}
              </p>
              <Link
                href={`/programs/${relatedProgram.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cerulean hover:text-brand-navy"
              >
                Explore full program
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          )}

          <div className="border-t border-border pt-6">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cerulean hover:text-brand-navy"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to all updates
            </Link>
          </div>
        </Reveal>
      </article>
    </>
  );
}

export default function NewsArticlePage({ params }: NewsArticlePageProps) {
  return (
    <Suspense fallback={<NewsArticleSkeleton />}>
      <NewsArticleContent params={params} />
    </Suspense>
  );
}