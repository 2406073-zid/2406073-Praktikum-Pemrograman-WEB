"use client";

import { useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";

import { NumberTicker } from "@/components/magic/number-ticker";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

const fallbackFact =
  "Cats are crepuscular: they are most active at dawn and dusk, which is why the corridor outside your bedroom door becomes a racetrack at five in the morning.";

const stats = [
  { value: 5, suffix: "", label: "layanan, satu tim kecil" },
  { value: 6, suffix: "", label: "hari buka setiap minggu" },
  { value: 5, suffix: " km", label: "antar-jemput gratis" },
  { value: 45, suffix: " mnt", label: "rata-rata sesi mandi" },
];

export function FactsSection() {
  const [fact, setFact] = useState(fallbackFact);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const loadFact = async () => {
    setLoading(true);
    setError(false);

    try {
      const response = await fetch("https://catfact.ninja/fact", {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("Fakta tidak merespons.");
      const data = (await response.json()) as { fact?: unknown };
      if (typeof data.fact !== "string" || data.fact.length === 0) {
        throw new Error("Fakta kosong.");
      }
      setFact(data.fact);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-labelledby="fakta-title"
      className="bg-accent py-20 text-accent-foreground md:py-28"
    >
      <div className="container grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <h2
            id="fakta-title"
            className="max-w-[16ch] font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          >
            Kucing, satu fakta setiap kali.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-accent-foreground/85">
            Fakta diambil langsung dari Cat Fact Ninja. Sebagian memang aneh,
            sebagian menjelaskan kenapa kucingmu begitu.
          </p>

          <blockquote className="mt-10 max-w-2xl">
            <p
              aria-live="polite"
              className="max-w-xl text-lg leading-relaxed tracking-[-0.01em]"
            >
              “{fact}”
            </p>
          </blockquote>

          {error && (
            <p role="status" className="mt-4 text-base font-medium">
              Fakta tidak bisa dimuat. Coba sekali lagi.
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button
              type="button"
              onClick={loadFact}
              disabled={loading}
              className="bg-foreground text-background hover:bg-foreground/90"
            >
              {loading ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="size-4" aria-hidden="true" />
              )}
              Fakta lain
            </Button>
            <p className="max-w-xs text-[13px] leading-relaxed text-accent-foreground/80">
              Sumber: Cat Fact Ninja, teks asli dalam bahasa Inggris.
            </p>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.1}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="font-display text-5xl font-semibold tracking-[-0.04em]">
                  <NumberTicker
                    value={stat.value}
                    suffix={stat.suffix}
                    className="text-accent-foreground"
                  />
                </dd>
                <dt className="mt-2 max-w-[12rem] text-base leading-relaxed text-accent-foreground/85">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-xs text-[13px] leading-relaxed text-accent-foreground/80">
            Angka-angka ini adalah janji operasional kami, bukan statistik
            pemasaran.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
