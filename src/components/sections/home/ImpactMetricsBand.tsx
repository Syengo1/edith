// src/components/sections/home/ImpactMetricsBand.tsx
import { Counter } from "@/components/motion/Counter";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import type { ImpactMetric } from "@/types/domain";

interface ImpactMetricsBandProps {
  metrics: ImpactMetric[];
}

export function ImpactMetricsBand({ metrics }: ImpactMetricsBandProps) {
  if (metrics.length === 0) return null;

  return (
    <section
      aria-label="Key foundation impact figures"
      className="border-b border-border/70 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => {
            // Avoid formatting calendar years (e.g. 2021) with thousands separators
            const isCalendarYear =
              metric.value >= 1900 && metric.value <= 2100 && !metric.unit;

            return (
              <StaggerItem key={metric.id}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border/80 bg-background/70 p-6 transition-colors hover:border-brand-cerulean/40">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-brand-cerulean uppercase">
                      {metric.label}
                    </p>
                    <p className="mt-2 font-display text-4xl font-bold tracking-tight text-brand-navy tabular-nums">
                      <Counter
                        value={metric.value}
                        suffix={metric.suffix}
                        formatThousands={!isCalendarYear}
                      />
                    </p>
                    {metric.unit && (
                      <p className="mt-1 text-xs font-medium text-brand-green">
                        {metric.unit}
                      </p>
                    )}
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                    {metric.context}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}