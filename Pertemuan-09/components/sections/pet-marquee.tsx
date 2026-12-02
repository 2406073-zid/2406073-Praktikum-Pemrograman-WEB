import Image from "next/image";

import { Marquee } from "@/components/magic/marquee";
import { Reveal } from "@/components/reveal";

const pets = [
  { name: "Boni", note: "2 tahun", image: "/images/dogs/dog-1.jpg" },
  { name: "Cinta", note: "3 tahun", image: "/images/dogs/dog-2.jpg" },
  { name: "Koko", note: "1,5 tahun", image: "/images/dogs/dog-3.jpg" },
  { name: "Mochi", note: "4 tahun", image: "/images/dogs/dog-4.jpg" },
  { name: "Senja", note: "8 bulan", image: "/images/dogs/dog-5.jpg" },
  { name: "Gembul", note: "2 tahun", image: "/images/dogs/dog-6.jpg" },
  { name: "Laluna", note: "kucing, 5 tahun", image: "/images/cat.jpg" },
];

export function PetMarquee() {
  return (
    <section aria-labelledby="marquee-title" className="pb-20 md:pb-28">
      <Reveal className="container mb-6">
        <h2
          id="marquee-title"
          className="font-display text-2xl font-semibold tracking-[-0.02em]"
        >
          Yang mampir minggu ini.
        </h2>
        <p className="mt-2 max-w-md text-base leading-relaxed text-muted-foreground">
          Sebagian sedang menjalani perawatan, sebagian lagi menunggu
          diperkenalkan.
        </p>
      </Reveal>

      <Marquee pauseOnHover className="[--duration:52s] [--gap:1rem]">
        {pets.map((pet) => (
          <figure key={pet.name} className="w-[15rem] shrink-0 md:w-[19rem]">
            <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
              <Image
                src={pet.image}
                alt={`${pet.name}, ${pet.note}`}
                fill
                sizes="304px"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-2 flex items-baseline justify-between text-sm">
              <span className="font-semibold">{pet.name}</span>
              <span className="text-muted-foreground">{pet.note}</span>
            </figcaption>
          </figure>
        ))}
      </Marquee>
    </section>
  );
}
