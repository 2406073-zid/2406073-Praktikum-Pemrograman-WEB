"use client";

import Image from "next/image";
import { Plus } from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { formatRupiah, products } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ShopSection() {
  const { add } = useCart();

  return (
    <section
      id="toko"
      aria-labelledby="toko-title"
      className="scroll-mt-20 pb-20 md:pb-28"
    >
      <div className="container">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2
              id="toko-title"
              className="max-w-[13ch] font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
            >
              Rak kecil, dipilih sendiri.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}>
            <p className="max-w-md text-base leading-relaxed text-foreground/90">
              Empat barang yang paling sering dibawa pulang. Kami hanya
              menyimpan yang benar-benar dipakai tim kami sendiri. Tidak ada rak
              penuh produk yang tidak jelas asalnya.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 md:gap-y-16">
          {products.map((product, index) => (
            <Reveal
              key={product.id}
              delay={(index % 2) * 0.08}
              className={cn("group flex flex-col", index % 2 === 1 && "md:mt-16")}
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-secondary">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex items-baseline justify-between gap-4 pt-4">
                <span className="text-[13px] font-medium text-muted-foreground">
                  {product.tag}
                </span>
                <span className="font-display text-lg font-semibold tabular-nums">
                  {formatRupiah(product.price)}
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">
                {product.name}
              </h3>
              <p className="mt-2 max-w-md text-base leading-relaxed text-foreground/90">
                {product.description}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{product.detail}</p>

              <div className="mt-5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => add(product.id)}
                  aria-label={`Tambahkan ${product.name} ke keranjang`}
                >
                  <Plus className="size-4" aria-hidden="true" />
                  Tambah ke keranjang
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
