"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import { products, type Product } from "@/lib/products";

type CartLine = {
  product: Product;
  qty: number;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);

  const add = useCallback((id: string) => {
    setCart((prev) => ({ ...prev, [id]: Math.min((prev[id] ?? 0) + 1, 9) }));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) {
        delete next[id];
      } else {
        next[id] = Math.min(qty, 9);
      }
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const lines = useMemo<CartLine[]>(
    () =>
      products
        .filter((product) => cart[product.id])
        .map((product) => ({ product, qty: cart[product.id] })),
    [cart],
  );

  const count = useMemo(
    () => lines.reduce((total, line) => total + line.qty, 0),
    [lines],
  );

  const subtotal = useMemo(
    () => lines.reduce((total, line) => total + line.qty * line.product.price, 0),
    [lines],
  );

  const value = useMemo<CartContextValue>(
    () => ({ lines, count, subtotal, open, setOpen, add, setQty, remove }),
    [lines, count, subtotal, open, add, setQty, remove],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart harus dipakai di dalam CartProvider.");
  }
  return context;
}
