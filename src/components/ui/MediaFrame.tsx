// src/components/ui/MediaFrame.tsx
import Image from "next/image";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PhotoSlotConfig } from "@/content/media";

interface MediaFrameProps {
  slot: PhotoSlotConfig;
  aspect?: "16/10" | "16/9" | "4/3" | "21/9";
  sizes?: string;
  priority?: boolean;
  tone?: "light" | "dark";
  className?: string;
}

const ASPECT_CLASSES: Record<NonNullable<MediaFrameProps["aspect"]>, string> = {
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "21/9": "aspect-[21/9]",
};

export function MediaFrame({
  slot,
  aspect = "16/10",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px",
  priority = false,
  tone = "light",
  className,
}: MediaFrameProps) {
  const { asset, fallbackLabel, fallbackCaption, locationTag } = slot;

  if (asset?.src) {
    return (
      <figure
        className={cn(
          "group relative overflow-hidden rounded-2xl border border-border/80 bg-muted",
          ASPECT_CLASSES[aspect],
          className
        )}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {(asset.caption || locationTag) && (
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/45 to-transparent px-4 pt-10 pb-3.5 text-white">
            {locationTag && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-gold">
                <MapPin className="size-3" aria-hidden="true" />
                {locationTag}
              </span>
            )}
            {asset.caption && (
              <p className="mt-0.5 text-xs leading-snug text-white/90 sm:text-sm">
                {asset.caption}
              </p>
            )}
          </figcaption>
        )}
      </figure>
    );
  }

  // Production-safe branded editorial frame when photography is not yet assigned
  return (
    <div
      className={cn(
        "relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-6",
        ASPECT_CLASSES[aspect],
        tone === "dark"
          ? "border-white/12 bg-gradient-to-br from-brand-cerulean/25 via-white/6 to-brand-green/15 text-white"
          : "border-brand-cerulean/20 bg-gradient-to-br from-brand-cerulean-light/70 via-white to-brand-green-soft/60 text-brand-navy",
        className
      )}
    >
      {/* Subtle geometric brand arcs echoing the logo emblem */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-12 -right-12 size-44 rounded-full border-[20px]",
          tone === "dark"
            ? "border-brand-cerulean/20"
            : "border-brand-cerulean/12"
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -bottom-10 -left-10 size-36 rounded-full border-[16px]",
          tone === "dark" ? "border-brand-gold/18" : "border-brand-green/12"
        )}
      />

      <div className="relative flex items-center justify-between gap-2">
        {locationTag && (
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold",
              tone === "dark"
                ? "bg-white/12 text-brand-gold"
                : "bg-white/90 text-brand-cerulean shadow-2xs"
            )}
          >
            <MapPin className="size-3" aria-hidden="true" />
            {locationTag}
          </span>
        )}
        <span
          aria-hidden="true"
          className="h-1.5 w-10 rounded-full bg-gradient-to-r from-brand-cerulean via-brand-green to-brand-gold"
        />
      </div>

      <div className="relative mt-auto max-w-md space-y-1">
        <p
          className={cn(
            "font-display text-lg font-semibold leading-snug sm:text-xl",
            tone === "dark" ? "text-white" : "text-brand-navy"
          )}
        >
          {fallbackLabel}
        </p>
        <p
          className={cn(
            "text-xs leading-relaxed sm:text-sm",
            tone === "dark" ? "text-white/75" : "text-muted-foreground"
          )}
        >
          {fallbackCaption}
        </p>
      </div>
    </div>
  );
}