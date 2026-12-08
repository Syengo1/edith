"use client";

import type { ReactNode } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { Toaster } from "@/components/ui/sonner";

export function AppProviders({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  const content = (
    <MotionConfig reducedMotion="user">
      {children}
      <Toaster position="bottom-right" richColors />
    </MotionConfig>
  );

  // Bypass smooth scroll hijacking if user prefers reduced motion
  if (prefersReducedMotion) {
    return content;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.1,
        smoothWheel: true,
      }}
    >
      {content}
    </ReactLenis>
  );
}