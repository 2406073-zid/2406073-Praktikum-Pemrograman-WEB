"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatRupiah } from "@/lib/products";
import { waLink } from "@/lib/wa";

export function CartSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { lines, subtotal, setQty, remove } = useCart();

  const message = [
    "Halo Bulu, saya mau pesan:",
    ...lines.map(
      (line) =>
        `- ${line.product.name} × ${line.qty}: ${formatRupiah(
          line.qty * line.product.price,
        )}`,
    ),
    "",
    `Subtotal: ${formatRupiah(subtotal)}`,
    "Nama:",
    "Ambil di toko / kirim ke:",
  ].join("\n");

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Keranjang</SheetTitle>
          <SheetDescription>
            {lines.length === 0
              ? "Belum ada yang dipilih."
              : `${lines.length} jenis barang, ${lines.reduce(
                  (total, line) => total + line.qty,
                  0,
                )} buah.`}
          </SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-4 pb-10">
            <ShoppingBag className="size-8 text-muted-foreground" aria-hidden="true" />
            <p className="font-display text-2xl font-semibold tracking-tight">
              Masih kosong.
            </p>
            <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
              Mulai dari ransum mingguan atau kasur yang tahan lama. Semua bisa
              diambil di Cihampelas.
            </p>
            <Button variant="outline" onClick={() => onOpenChange(false)} asChild>
              <a href="#toko">Lihat rak</a>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex flex-col gap-5">
              {lines.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-4">
                  <div className="relative size-20 shrink-0 overflow-hidden bg-secondary">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold leading-snug">
                        {product.name}
                      </p>
                      <p className="whitespace-nowrap text-sm font-semibold">
                        {formatRupiah(product.price * qty)}
                      </p>
                    </div>
                    <p className="mt-0.5 text-[13px] text-muted-foreground">
                      {product.detail}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex items-center rounded-[var(--radius)] bg-secondary">
                        <button
                          type="button"
                          className="grid size-8 place-items-center text-foreground/70 transition-colors hover:text-foreground"
                          onClick={() => setQty(product.id, qty - 1)}
                          aria-label={`Kurangi ${product.name}`}
                        >
                          <Minus className="size-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-sm tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          className="grid size-8 place-items-center text-foreground/70 transition-colors hover:text-foreground"
                          onClick={() => setQty(product.id, qty + 1)}
                          aria-label={`Tambah ${product.name}`}
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="grid size-8 place-items-center text-muted-foreground transition-colors hover:text-destructive"
                        onClick={() => remove(product.id)}
                        aria-label={`Hapus ${product.name}`}
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col gap-3 pt-6">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="font-display text-2xl font-semibold tabular-nums">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                Pembayaran di toko. Kirim gratis di atas Rp 300.000, atau ambil
                sendiri di Cihampelas.
              </p>
              <Button asChild className="w-full" size="lg">
                <a href={waLink(message)} target="_blank" rel="noreferrer">
                  Pesan lewat WhatsApp
                </a>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
