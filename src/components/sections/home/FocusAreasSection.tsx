// src/components/sections/home/FocusAreasSection.tsx
import {
  GraduationCap,
  HeartHandshake,
  Megaphone,
  Sprout,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { FocusArea } from "@/types/domain";

interface FocusAreasSectionProps {
  focusAreas: FocusArea[];
}

const ICON_CONFIG: Record<
  FocusArea["iconName"],
  {
    Icon: typeof GraduationCap;
    badgeClass: string;
    accentBarClass: string;
  }
> = {
  "graduation-cap": {
    Icon: GraduationCap,
    badgeClass: "bg-brand-cerulean-light text-brand-cerulean",
    accentBarClass: "bg-brand-cerulean",
  },
  megaphone: {
    Icon: Megaphone,
    badgeClass: "bg-brand-indigo/12 text-brand-indigo",
    accentBarClass: "bg-brand-indigo",
  },
  "heart-handshake": {
    Icon: HeartHandshake,
    badgeClass: "bg-brand-green-soft text-brand-green",
    accentBarClass: "bg-brand-green",
  },
  sprout: {
    Icon: Sprout,
    badgeClass: "bg-brand-gold-soft text-brand-navy",
    accentBarClass: "bg-brand-gold",
  },
};

export function FocusAreasSection({ focusAreas }: FocusAreasSectionProps) {
  return (
    <section
      aria-labelledby="focus-areas-heading"
      className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold tracking-wider text-brand-cerulean uppercase">
          How We Create Lasting Change
        </p>
        <h2
          id="focus-areas-heading"
          className="font-display text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl"
        >
          Four Strategic Focus Areas
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground">
          Every initiative addresses the systemic barriers behind poverty—pairing
          practical skills and assistive resources with sustained community
          advocacy.
        </p>
      </Reveal>

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {focusAreas.map((area) => {
          const { Icon, badgeClass, accentBarClass } =
            ICON_CONFIG[area.iconName];

          return (
            <StaggerItem key={area.id}>
              <Card className="group relative h-full overflow-hidden border-border/85 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-cerulean/40 hover:shadow-md">
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-0 left-0 w-1 transition-all duration-300 group-hover:w-1.5",
                    accentBarClass
                  )}
                />

                <CardHeader className="flex flex-row items-start justify-between gap-4 pl-7">
                  <div className="space-y-2">
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      0{area.order}
                    </span>
                    <CardTitle className="font-display text-xl text-brand-navy">
                      {area.title}
                    </CardTitle>
                  </div>

                  <div
                    className={cn(
                      "flex size-12 shrink-0 items-center justify-center rounded-xl",
                      badgeClass
                    )}
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                </CardHeader>

                <CardContent className="pl-7">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {area.summary}
                  </p>
                </CardContent>
              </Card>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}