"use client";

import { useState } from "react";
import { Menu, PawPrint, ShoppingBag, X } from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { CartSheet } from "@/components/cart-sheet";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#adopsi", label: "Adopsi" },
  { href: "#layanan", label: "Layanan" },
  { href: "#toko", label: "Toko" },
  { href: "#tanya", label: "Tanya jawab" },
];

export function SiteHeader() {
  const { count, open, setOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="container flex h-[76px] items-center justify-between gap-6">
        <a href="#atas" className="flex items-center gap-2.5" aria-label="Bulu, ke atas halaman">
          <span className="grid size-9 place-items-center rounded-[var(--radius)] bg-accent text-accent-foreground">
            <PawPrint className="size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-2xl font-semibold tracking-[-0.04em]">
            bulu
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/75 transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => setOpen(true)}
            aria-label={`Buka keranjang, ${count} barang`}
          >
            <ShoppingBag className="size-[18px]" aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-accent text-[13px] font-bold text-accent-foreground">
                {count}
              </span>
            )}
          </Button>

          <Button asChild className="hidden md:inline-flex" size="sm">
            <a href="#layanan">Pesan grooming</a>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="menu-seluler"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div id="menu-seluler" className="bg-background lg:hidden">
          <nav aria-label="Navigasi seluler" className="container flex flex-col gap-1 pb-6 pt-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 font-display text-xl font-medium"
              >
                {link.label}
              </a>
            ))}
            <Button asChild className="mt-3 w-full">
              <a href="#layanan" onClick={() => setMenuOpen(false)}>
                Pesan grooming
              </a>
            </Button>
          </nav>
        </div>
      )}

      <CartSheet open={open} onOpenChange={setOpen} />
    </header>
  );
}
