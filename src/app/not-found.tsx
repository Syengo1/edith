// src/app/not-found.tsx
import Link from "next/link";
import { ArrowLeft, Compass, Heart } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-brand-cerulean-light/40 via-background to-background px-4 py-16 text-center">
      <BrandLogo size="lg" priority />

      <div className="mt-8 max-w-lg space-y-4">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-cerulean-light px-3.5 py-1 font-mono text-xs font-semibold text-brand-cerulean">
          <Compass className="size-3.5" aria-hidden="true" />
          404 • Page Not Found
        </p>

        <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
          We couldn’t find that page.
        </h1>

        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          The page you are looking for may have moved during our website update.
          Use the links below to explore our programs or support our work.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-cerulean px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-cerulean/90"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Home
        </Link>

        <Link
          href="/programs"
          className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-white px-6 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-cerulean hover:text-brand-cerulean"
        >
          Explore Programs
        </Link>

        <Link
          href="/donate"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-gold px-6 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold/90"
        >
          <Heart className="size-4" aria-hidden="true" />
          Donate
        </Link>
      </div>
    </div>
  );
}