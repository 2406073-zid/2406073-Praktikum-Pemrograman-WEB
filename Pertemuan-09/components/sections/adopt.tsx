"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Heart,
  Loader2,
  MessageCircle,
  RefreshCw,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  breedOptions,
  buildPets,
  fallbackPets,
  type Pet,
} from "@/lib/pets";
import { cn } from "@/lib/utils";
import { waLink } from "@/lib/wa";

function PetPhoto({ pet, sizes }: { pet: Pet; sizes: string }) {
  const [src, setSrc] = useState(pet.image);

  useEffect(() => {
    setSrc(pet.image);
  }, [pet.image]);

  return (
    <Image
      src={src}
      alt={`${pet.name}, ${pet.breed}`}
      fill
      sizes={sizes}
      onError={() => setSrc(`/images/dogs/dog-${(pet.name.length % 6) + 1}.jpg`)}
      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
    />
  );
}

export function AdoptSection() {
  const [breedId, setBreedId] = useState("semua");
  const [pets, setPets] = useState<Pet[]>(fallbackPets);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [selected, setSelected] = useState<Pet | null>(null);
  const [nonce, setNonce] = useState(0);

  const loadPets = useCallback(
    async (signal: AbortSignal) => {
      const breed =
        breedOptions.find((option) => option.id === breedId) ?? breedOptions[0];

      const requestImages = async (path: string, count: number) => {
        const response = await fetch(
          `https://dog.ceo/api/breed/${path}/images/random/${count}`,
          { signal, cache: "no-store" },
        );
        if (!response.ok) throw new Error("Galeri tidak merespons.");
        const data = (await response.json()) as { message?: unknown };
        if (!Array.isArray(data.message)) {
          throw new Error("Format foto tidak dikenal.");
        }
        return data.message as string[];
      };

      if (breed.path) {
        const urls = await requestImages(breed.path, 9);
        return buildPets(breed.breedLabel, urls);
      }

      const featured = breedOptions.filter((option) => option.id !== "semua");
      const groups = await Promise.allSettled(
        featured.map(async (option, index) => {
          const urls = await requestImages(option.path, 1);
          return buildPets(option.breedLabel, urls, index);
        }),
      );

      const pets = groups.flatMap((group) =>
        group.status === "fulfilled" ? group.value : [],
      );
      if (pets.length === 0) throw new Error("Tidak ada foto yang bisa dimuat.");
      return pets;
    },
    [breedId],
  );

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setLoading(true);
    setError(false);

    loadPets(controller.signal)
      .then((next) => {
        if (!active) return;
        setPets(next);
        setLoading(false);
      })
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        if (!active) return;
        setPets(fallbackPets);
        setError(true);
        setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [loadPets, nonce]);

  const toggleSaved = (id: string) => {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="adopsi"
      aria-labelledby="adopsi-title"
      className="scroll-mt-20 bg-primary py-20 text-primary-foreground md:py-28"
    >
      <div className="container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <h2
              id="adopsi-title"
              className="font-display text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
            >
              Sedang mencari rumah.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-primary-foreground/85">
              Ganti ras, lihat foto terbaru, lalu simpan yang membuatmu
              berhenti menggulir. Semua janji temu dijadwalkan satu per satu.
            </p>
          </Reveal>

          <Reveal className="flex flex-col items-start gap-3" delay={0.08}>
            <div className="flex flex-wrap gap-1.5">
              {breedOptions.map((breed) => {
                const active = breed.id === breedId;
                return (
                  <button
                    key={breed.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setBreedId(breed.id)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-primary",
                      active
                        ? "bg-background text-foreground"
                        : "bg-primary-foreground/10 text-primary-foreground/80 hover:bg-primary-foreground/20 hover:text-primary-foreground",
                    )}
                  >
                    {breed.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setNonce((prev) => prev + 1)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-foreground/70 transition-colors hover:text-primary-foreground disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="size-3.5" aria-hidden="true" />
              )}
              Foto lain
            </button>
          </Reveal>
        </div>

        {error && (
          <p
            role="status"
            className="mt-8 max-w-2xl bg-primary-foreground/10 px-4 py-3 text-base text-primary-foreground/90"
          >
            Galeri live sedang tidak bisa dihubungi. Yang tampil sekarang adalah
            foto arsip dari toko.
          </p>
        )}

        <div
          className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          aria-busy={loading}
        >
          {pets.map((pet, index) => {
                const isSaved = saved.includes(pet.id);
                return (
                  <Reveal
                    key={pet.id}
                    delay={(index % 3) * 0.05}
                    className="group flex flex-col"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-primary-foreground/10">
                      <PetPhoto
                        pet={pet}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                      <button
                        type="button"
                        onClick={() => toggleSaved(pet.id)}
                        aria-pressed={isSaved}
                        aria-label={
                          isSaved
                            ? `Hapus ${pet.name} dari simpanan`
                            : `Simpan ${pet.name}`
                        }
                        className={cn(
                          "absolute right-3 top-3 grid size-9 place-items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background",
                          isSaved
                            ? "bg-accent text-accent-foreground"
                            : "bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
                        )}
                      >
                        <Heart
                          className="size-4"
                          fill={isSaved ? "currentColor" : "none"}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col gap-1.5 pt-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                          {pet.name}
                        </h3>
                        <span className="text-sm text-primary-foreground/60">
                          {pet.age} · {pet.sex}
                        </span>
                      </div>
                      <p className="text-sm text-primary-foreground/60">
                        {pet.breed === "Ras belum dicek"
                          ? "Sedang di Cihampelas"
                          : pet.breed}
                      </p>
                      <p className="mt-1 text-base leading-relaxed text-primary-foreground/90">
                        {pet.blurb}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelected(pet)}
                        className="mt-3 inline-flex w-fit items-center gap-1.5 text-sm font-semibold underline decoration-primary-foreground/30 underline-offset-4 transition-colors hover:decoration-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
                      >
                        Kenalan
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </Reveal>
                );
              })}
        </div>

        <div className="mt-10 flex flex-col gap-1 text-[13px] leading-relaxed text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Foto langsung dari Dog CEO API. Nama, usia, dan sifat adalah contoh
            untuk demo.
          </p>
          <p aria-live="polite">{saved.length} disimpan</p>
        </div>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          {selected && (
            <>
              <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
                <PetPhoto pet={selected} sizes="(min-width: 640px) 640px, 100vw" />
              </div>
              <DialogHeader>
                <DialogTitle>
                  {selected.name}, {selected.age}
                </DialogTitle>
                <DialogDescription>
                  {selected.breed} · {selected.sex}
                </DialogDescription>
              </DialogHeader>
              <p className="text-base leading-relaxed text-foreground/90">
                {selected.blurb} Sudah divaksin dan siap dikenalkan. Kami
                membuka janji temu per jam supaya {selected.name} tidak stres.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-base text-foreground/70">
                {selected.traits.map((trait) => (
                  <span key={trait}>{trait}</span>
                ))}
              </div>
              <DialogFooter className="mt-2">
                <DialogClose asChild>
                  <Button variant="outline">Nanti dulu</Button>
                </DialogClose>
                <Button asChild>
                  <a
                    href={waLink(
                      `Halo Bulu, saya ingin kenalan dengan ${selected.name} (${selected.breed}). Kapan bisa janji temu?`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Tanya soal {selected.name}
                  </a>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
