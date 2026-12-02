import Image from "next/image";
import { Clock } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { BookingForm } from "@/components/sections/booking-form";

const services = [
  {
    name: "Mandi & blow dry",
    meta: "30–45 menit",
    price: "Rp 90.000",
    note: "Sampo hypoallergenic, pengeringan perlahan, telinga dibersihkan.",
  },
  {
    name: "Potong bulu & styling",
    meta: "60–90 menit",
    price: "Rp 175.000",
    note: "Gunting tangan, bukan clipper. Bentuk mengikuti bulu alaminya.",
  },
  {
    name: "Vaksin & cek kesehatan",
    meta: "20 menit",
    price: "Rp 250.000",
    note: "Bersama dokter hewan mitra. Buku vaksin ikut dibawa pulang.",
  },
  {
    name: "Penitipan harian",
    meta: "per hari",
    price: "Rp 150.000",
    note: "Kamar berpendingin, jalan pagi dan sore, laporan lewat foto.",
  },
  {
    name: "Konsultasi perilaku",
    meta: "45 menit",
    price: "Rp 200.000",
    note: "Untuk kucing yang stres pindah rumah atau anjing yang mudah menggonggong.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="layanan"
      aria-labelledby="layanan-title"
      className="scroll-mt-20 py-20 md:py-28"
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <h2
              id="layanan-title"
              className="max-w-[14ch] font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
            >
              Dari mandi sampai menginap.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-foreground/90">
              Satu tim kecil, jadwal per jam. Kami sengaja membatasi jumlah
              hewan per hari supaya tidak ada yang menunggu di kandang.
            </p>

            <dl className="mt-10 flex flex-col gap-7">
              {services.map((service) => (
                <div key={service.name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <dt className="font-display text-lg font-semibold tracking-[-0.02em]">
                      {service.name}
                    </dt>
                    <dd className="flex items-baseline gap-3 text-sm">
                      <span className="text-muted-foreground">{service.meta}</span>
                      <span className="font-semibold tabular-nums">
                        {service.price}
                      </span>
                    </dd>
                  </div>
                  <p className="mt-1.5 max-w-md text-base leading-relaxed text-foreground/80">
                    {service.note}
                  </p>
                </div>
              ))}
            </dl>

            <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="size-4" aria-hidden="true" />
              Senin tutup. Antar-jemput gratis dalam radius 5 km.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.1}>
            <figure className="lg:sticky lg:top-24">
              <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                <Image
                  src="/images/cat.jpg"
                  alt="Kucing tabby abu-abu duduk tenang di bangku kayu ruang grooming"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-muted-foreground">
                <span>Ruang grooming, lantai dua.</span>
                <span className="hidden sm:inline">Laluna, 5 tahun.</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal className="mt-16 bg-secondary p-6 md:mt-20 md:p-10">
          <BookingForm />
        </Reveal>
      </div>
    </section>
  );
}
