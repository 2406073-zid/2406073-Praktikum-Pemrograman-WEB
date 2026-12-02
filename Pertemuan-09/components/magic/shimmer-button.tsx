"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

type ShimmerButtonProps = React.ComponentPropsWithoutRef<"a">;

export function ShimmerButton({
  className,
  children,
  ...props
}: ShimmerButtonProps) {
  const reduceMotion = useReducedMotion();

  return (
    <a
      className={cn(
        "group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-[var(--radius)] bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:translate-y-px",
        className,
      )}
      {...props}
    >
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-primary-foreground/20"
          initial={{ x: "-130%" }}
          animate={{ x: "330%" }}
          transition={{
            repeat: Infinity,
            duration: 2.4,
            ease: "easeInOut",
            repeatDelay: 2.2,
          }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </a>
  );
}
