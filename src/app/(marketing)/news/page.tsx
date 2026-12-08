// src/app/(marketing)/news/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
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
import type { NewsArticle } from "@/types/domain";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Field updates, partnership announcements, and community milestones from the Edith Nyenze Foundation.",
};

const CATEGORY_LABELS: Record<NewsArticle["category"], string> = {
  "program-update": "Program Update",
  community: "Community",
  award: "Recognition",
  partnership: "Partnership",
};

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-KE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function NewsPage() {
  const articles = await foundationRepository.getNewsArticles();

  return (
    <>
      <PageHeader
        eyebrow="Field Dispatches"
        title="News & Community Updates"
        description="Updates on mobility aid distributions, partnerships, advocacy campaigns, and community milestones."
        breadcrumbs={[{ label: "News" }]}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {articles.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center">
            <p className="text-sm text-muted-foreground">
              New community updates will be published here soon.
            </p>
          </div>
        ) : (
          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <StaggerItem key={article.id}>
                <Card className="group flex h-full flex-col justify-between border-border/85 transition-all duration-300 hover:-translate-y-1 hover:border-brand-cerulean/40 hover:shadow-md">
                  <div>
                    <CardHeader className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <Badge className="rounded-full bg-brand-green-soft font-semibold text-brand-green hover:bg-brand-green-soft">
                          {CATEGORY_LABELS[article.category]}
                        </Badge>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="size-3.5" aria-hidden="true" />
                          <time dateTime={article.publishedAt}>
                            {formatDate(article.publishedAt)}
                          </time>
                        </span>
                      </div>

                      <CardTitle className="font-display text-xl leading-snug text-brand-navy group-hover:text-brand-cerulean">
                        <Link href={`/news/${article.slug}`}>
                          {article.title}
                        </Link>
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {article.excerpt}
                      </p>
                      {article.location && (
                        <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {article.location}
                        </p>
                      )}
                    </CardContent>
                  </div>

                  <CardFooter className="pt-2">
                    <Link
                      href={`/news/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cerulean group-hover:text-brand-navy"
                    >
                      Read article
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </CardFooter>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </section>
    </>
  );
}