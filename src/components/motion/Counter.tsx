// src/components/motion/Counter.tsx
"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

interface CounterProps {
  value: number;
  suffix?: string;
  duration?: number;
  formatThousands?: boolean;
  className?: string;
}

export function Counter({
  value,
  suffix = "",
  duration = 1.4,
  formatThousands = true,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();

  const motionValue = useMotionValue(prefersReducedMotion ? value : 0);

  const formatted = useTransform(motionValue, (latest) => {
    const rounded = Math.round(latest);
    const base = formatThousands
      ? rounded.toLocaleString("en-KE")
      : String(rounded);
    return `${base}${suffix}`;
  });

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion) {
      motionValue.set(value);
      return;
    }

    const controls = animate(motionValue, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });

    return () => controls.stop();
  }, [duration, isInView, motionValue, prefersReducedMotion, value]);

  return (
    <span ref={ref} className={className}>
      <motion.span>{formatted}</motion.span>
    </span>
  );
}