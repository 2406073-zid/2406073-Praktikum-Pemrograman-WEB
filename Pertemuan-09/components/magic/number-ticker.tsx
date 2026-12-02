"use client";

import { useEffect, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

import { cn } from "@/lib/utils";

interface NumberTickerProps {
  value: number;
  direction?: "up" | "down";
  delay?: number;
  className?: string;
  decimalPlaces?: number;
  prefix?: string;
  suffix?: string;
}

export function NumberTicker({
  value,
  direction = "up",
  delay = 0,
  className,
  decimalPlaces = 0,
  prefix = "",
  suffix = "",
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(direction === "down" ? value : 0);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "0px" });

  const initial = direction === "down" ? value : 0;
  const formatter = new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  });

  useEffect(() => {
    if (!isInView || reduceMotion) return;
    const timer = setTimeout(
      () => motionValue.set(direction === "down" ? -value : value),
      delay * 1000,
    );
    return () => clearTimeout(timer);
  }, [isInView, reduceMotion, motionValue, direction, value, delay]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (!ref.current) return;
      const display = Math.abs(Number(latest.toFixed(decimalPlaces)));
      ref.current.textContent = `${prefix}${formatter.format(display)}${suffix}`;
    });
  }, [springValue, decimalPlaces, prefix, suffix, formatter]);

  if (reduceMotion) {
    return (
      <span className={cn("inline-block tabular-nums tracking-tight", className)}>
        {prefix}
        {formatter.format(value)}
        {suffix}
      </span>
    );
  }

  return (
    <span ref={ref} className={cn("inline-block tabular-nums tracking-tight", className)}>
      {prefix}
      {formatter.format(initial)}
      {suffix}
    </span>
  );
}
