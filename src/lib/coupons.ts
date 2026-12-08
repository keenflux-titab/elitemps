import { COUPONS, type Coupon } from "@/config/coupons";
import type { Product } from "@/config/products";
import { formatINR } from "./helpers";

export interface CouponResult {
  coupon?: Coupon;
  valid: boolean;
  reason?: string;
  discount: number;
}

export const findCoupon = (code: string) => COUPONS.find((c) => c.code.toUpperCase() === code.trim().toUpperCase());

export const couponBadge = (c: Coupon) => (c.percent ? `${c.percent}% OFF` : `${formatINR(c.flat ?? 0)} OFF`);

/** Validate a code against cart lines and work out the discount (in whole rupees). */
export function evaluateCoupon(code: string | null | undefined, lines: { product?: Product; qty: number }[]): CouponResult {
  if (!code) return { valid: false, discount: 0 };
  const coupon = findCoupon(code);
  if (!coupon) return { valid: false, reason: "This code doesn't exist", discount: 0 };
  if (!coupon.active) return { coupon, valid: false, reason: "This code is no longer active", discount: 0 };
  if (coupon.expires && Date.now() > new Date(coupon.expires + "T23:59:59").getTime())
    return { coupon, valid: false, reason: "This code has expired", discount: 0 };

  const subtotal = lines.reduce((a, l) => a + (l.product?.price ?? 0) * l.qty, 0);
  if (coupon.minOrder && subtotal < coupon.minOrder)
    return { coupon, valid: false, reason: `Minimum order of ${formatINR(coupon.minOrder)} required`, discount: 0 };

  const eligible = lines
    .filter((l) => l.product && (!coupon.categories || coupon.categories.includes(l.product.category)))
    .reduce((a, l) => a + (l.product!.price ?? 0) * l.qty, 0);
  if (eligible <= 0) return { coupon, valid: false, reason: "No items in your cart qualify for this code", discount: 0 };

  let discount = coupon.percent ? Math.floor((eligible * coupon.percent) / 100) : coupon.flat ?? 0;
  if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
  discount = Math.min(discount, eligible);
  return { coupon, valid: true, discount };
}
