// src/components/layout/BrandLogo.tsx
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  name?: string;
  size?: "sm" | "md" | "lg";
  surface?: "light" | "dark";
  priority?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { width: 132, height: 48, className: "h-10 w-auto" },
  md: { width: 156, height: 56, className: "h-11 w-auto sm:h-12" },
  lg: { width: 184, height: 66, className: "h-14 w-auto" },
} as const;

export function BrandLogo({
  name = "Edith Nyenze Foundation",
  size = "md",
  surface = "light",
  priority = false,
  className,
}: BrandLogoProps) {
  const dimensions = SIZE_MAP[size];

  return (
    <Link
      href="/"
      aria-label={`${name} — Home`}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex items-center rounded-lg transition-transform duration-300 group-hover:scale-[1.02]",
          surface === "dark" && "bg-white/95 px-2.5 py-1.5 shadow-sm"
        )}
      >
        <Image
          src="/brand/logo.svg"
          alt={name}
          width={dimensions.width}
          height={dimensions.height}
          priority={priority}
          unoptimized
          className={cn(dimensions.className, "object-contain")}
        />
      </span>
    </Link>
  );
}