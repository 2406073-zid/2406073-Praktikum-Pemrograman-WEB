"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { ShimmerButton } from "@/components/magic/shimmer-button";
import { Button } from "@/components/ui/button";

export function Hero() {
  const reduceMotion = useReducedMotion();

  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.7,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section id="atas" className="container pb-14 pt-6 md:pb-20 md:pt-10">
      <motion.h1
        {...rise(0.05)}
        className="max-w-[16ch] font-display text-[clamp(2.1rem,7vw,6.2rem)] font-semibold leading-[0.92] tracking-[-0.045em]"
      >
        Rumah kedua
        <br />
        untuk yang berbulu.
      </motion.h1>

      <div className="mt-10 grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div {...rise(0.18)} className="lg:col-span-5">
          <p className="max-w-md text-lg leading-relaxed text-foreground/80">
            Bulu memandikan, merawat, dan mencarikan rumah untuk anjing dan
            kucing di Bandung, satu ekor dalam satu waktu.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <ShimmerButton href="#adopsi">
              Temui sahabatmu
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </ShimmerButton>
            <Button variant="ghost" size="lg" asChild>
              <a href="#layanan">
                Lihat layanan
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>

          <p className="mt-10 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              Jl. Cihampelas 118, Bandung
              <br />
              Selasa–Minggu, 09.00–19.00. Senin tutup.
            </span>
          </p>
        </motion.div>

        <motion.div {...rise(0.3)} className="lg:col-span-7">
          <div className="relative aspect-[16/11] overflow-hidden bg-secondary">
            <Image
              src="/images/hero.jpg"
              alt="Perawat Bulu memangku anjing cokelat berbulu kasar di dalam toko yang terang"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-4 text-sm text-muted-foreground">
            <span>Cihampelas, Selasa pagi.</span>
            <span className="hidden sm:inline">
              Boni, 2 tahun, sedang mencari rumah.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
