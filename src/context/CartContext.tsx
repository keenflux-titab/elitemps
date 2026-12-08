import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct, type Product } from "@/config/products";
import { evaluateCoupon, findCoupon, type CouponResult } from "@/lib/coupons";

export interface CartLine {
  product: Product;
  qty: number;
}

interface CartCtx {
  lines: CartLine[];
  count: number;
  subtotal: number;
  /** Applied discount code (may be invalid for current cart — see couponResult) */
  couponCode: string | null;
  couponResult: CouponResult;
  discount: number;
  total: number;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = "elite-cart-v1";
const COUPON_KEY = "elite-coupon-v1";
const MAX_QTY = 99;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      // Validate stored data against the catalogue (ignore tampered / stale entries)
      const clean: Record<string, number> = {};
      for (const [id, q] of Object.entries(raw)) {
        const p = getProduct(id);
        const n = Math.floor(Number(q));
        if (p && p.price !== null && n > 0) clean[id] = Math.min(n, MAX_QTY);
      }
      return clean;
    } catch {
      return {};
    }
  });

  const [couponCode, setCouponCode] = useState<string | null>(() => {
    try {
      const c = localStorage.getItem(COUPON_KEY);
      return c && findCoupon(c) ? c.toUpperCase() : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (couponCode) localStorage.setItem(COUPON_KEY, couponCode);
      else localStorage.removeItem(COUPON_KEY);
    } catch {
      /* ignore */
    }
  }, [couponCode]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  const value = useMemo<CartCtx>(() => {
    const lines: CartLine[] = Object.entries(items)
      .map(([id, qty]) => ({ product: getProduct(id)!, qty }))
      .filter((l) => l.product);
    const subtotal = lines.reduce((a, l) => a + (l.product.price ?? 0) * l.qty, 0);
    const couponResult = evaluateCoupon(couponCode, lines);
    const discount = couponResult.valid ? couponResult.discount : 0;
    return {
      lines,
      count: lines.reduce((a, l) => a + l.qty, 0),
      subtotal,
      couponCode,
      couponResult,
      discount,
      total: subtotal - discount,
      applyCoupon: (raw) => {
        const code = raw.replace(/[^A-Za-z0-9]/g, "").toUpperCase().slice(0, 24);
        const c = findCoupon(code);
        if (!code) return { ok: false, message: "Enter a discount code" };
        if (!c) return { ok: false, message: "Invalid discount code" };
        const res = evaluateCoupon(code, lines);
        if (!c.active || res.reason === "This code has expired") return { ok: false, message: res.reason ?? "Code not active" };
        setCouponCode(code);
        return res.valid || !lines.length
          ? { ok: true, message: `${code} applied — ${c.label}` }
          : { ok: true, message: `${code} saved — ${res.reason}` };
      },
      removeCoupon: () => setCouponCode(null),
      add: (id, qty = 1) =>
        setItems((s) => {
          const p = getProduct(id);
          if (!p || p.price === null) return s;
          return { ...s, [id]: Math.min((s[id] || 0) + qty, MAX_QTY) };
        }),
      setQty: (id, qty) =>
        setItems((s) => {
          const n = Math.max(0, Math.min(Math.floor(qty), MAX_QTY));
          const next = { ...s };
          if (n === 0) delete next[id];
          else next[id] = n;
          return next;
        }),
      remove: (id) =>
        setItems((s) => {
          const next = { ...s };
          delete next[id];
          return next;
        }),
      clear: () => setItems({}),
    };
  }, [items, couponCode]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
}
