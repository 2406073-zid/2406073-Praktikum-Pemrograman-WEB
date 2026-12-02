import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { waLink } from "@/lib/wa";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container pb-8 pt-16 md:pt-20">
        <Reveal className="max-w-4xl">
          <p className="font-display text-[clamp(4rem,15vw,12rem)] font-semibold leading-[0.78] tracking-[-0.06em]">
            bulu.
          </p>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-primary-foreground/75">
            Rumah kedua untuk yang berbulu. Cihampelas, Bandung, sejak 2016.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="font-display text-base font-semibold">Kunjungi</h2>
            <a
              href="https://maps.google.com/?q=Jl.+Cihampelas+118+Bandung"
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-start gap-2 leading-relaxed text-primary-foreground/75 transition-colors hover:text-primary-foreground"
            >
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              Jl. Cihampelas 118
              <br />
              Bandung 40131
            </a>
          </div>

          <div>
            <h2 className="font-display text-base font-semibold">Buka</h2>
            <p className="mt-3 leading-relaxed text-primary-foreground/75">
              Selasa–Minggu
              <br />
              09.00–19.00
              <br />
              Senin tutup
            </p>
          </div>

          <div>
            <h2 className="font-display text-base font-semibold">Hubungi</h2>
            <div className="mt-3 flex flex-col gap-2 text-primary-foreground/75">
              <a
                href={waLink("Halo Bulu, saya mau bertanya.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary-foreground"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href="mailto:halo@bulu.bdg"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary-foreground"
              >
                <Mail className="size-4" aria-hidden="true" />
                halo@bulu.bdg
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary-foreground"
              >
                <Instagram className="size-4" aria-hidden="true" />
                @bulu.bdg
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-display text-base font-semibold">Halaman</h2>
            <div className="mt-3 flex flex-col gap-2 text-primary-foreground/75">
              <a href="#adopsi" className="transition-colors hover:text-primary-foreground">
                Adopsi
              </a>
              <a href="#layanan" className="transition-colors hover:text-primary-foreground">
                Layanan & harga
              </a>
              <a href="#toko" className="transition-colors hover:text-primary-foreground">
                Toko
              </a>
              <a href="#tanya" className="transition-colors hover:text-primary-foreground">
                Tanya jawab
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 text-[13px] leading-relaxed text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Bulu. Dibuat di Bandung.</p>
          <p>
            Foto anjing:{" "}
            <a
              href="https://dog.ceo/dog-api/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-primary-foreground"
            >
              Dog CEO API
            </a>
            {" · "}
            Fakta kucing:{" "}
            <a
              href="https://catfact.ninja"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-primary-foreground"
            >
              Cat Fact Ninja
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
