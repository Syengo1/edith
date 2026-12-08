// src/components/layout/PageHeader.tsx
import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border/75 bg-gradient-to-b from-brand-cerulean-light/45 via-background to-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-cerulean/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-brand-cerulean"
                >
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li
                  key={crumb.label}
                  className="inline-flex items-center gap-1.5"
                >
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-brand-cerulean"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-foreground" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <Reveal y={16} className="max-w-3xl space-y-4">
          <Badge className="rounded-full border border-brand-cerulean/20 bg-white/90 px-3.5 py-1 text-xs font-semibold text-brand-cerulean hover:bg-white">
            {eyebrow}
          </Badge>

          <h1 className="font-display text-3xl leading-[1.12] font-semibold tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>

          {actions && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {actions}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}