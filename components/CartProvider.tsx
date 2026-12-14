"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

export type CartItem = { name: string; price: number | null; detail: string; q: number };

type CartCtx = {
  items: CartItem[];
  count: number;
  total: number;
  add: (name: string, price: number | null, detail?: string) => void;
  changeQty: (index: number, delta: number) => void;
  clear: () => void;
  toast: (msg: string) => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "mhb-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, loaded]);

  const toast = useCallback((m: string) => {
    setMsg(m);
    setShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 2400);
  }, []);

  const add = useCallback(
    (name: string, price: number | null, detail = "") => {
      setItems((prev) => {
        const i = prev.findIndex((c) => c.name === name && c.detail === detail);
        if (i >= 0) return prev.map((c, j) => (j === i ? { ...c, q: c.q + 1 } : c));
        return [...prev, { name, price, detail, q: 1 }];
      });
      toast(`« ${name} » ajouté au panier`);
    },
    [toast]
  );

  const changeQty = useCallback((index: number, delta: number) => {
    setItems((prev) => prev.map((c, i) => (i === index ? { ...c, q: c.q + delta } : c)).filter((c) => c.q > 0));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((s, c) => s + c.q, 0),
      total: items.reduce((s, c) => s + (c.price ?? 0) * c.q, 0),
      add,
      changeQty,
      clear,
      toast,
    }),
    [items, add, changeQty, clear, toast]
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className={`toast${show ? " show" : ""}`} role="status" aria-live="polite">
        {msg}
      </div>
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}
