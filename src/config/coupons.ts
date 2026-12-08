/**
 * ─────────────────────────────────────────────────────────────
 *  ELITE SMP — DISCOUNT CODES
 *  Add / edit / disable discount codes here.
 *
 *  • code        → what players type (A–Z, 0–9 only, UPPERCASE)
 *  • percent     → % off   (use either percent OR flat)
 *  • flat        → ₹ off
 *  • minOrder    → minimum cart value in ₹ (optional)
 *  • maxDiscount → cap for % codes in ₹ (optional)
 *  • categories  → only these categories get the discount (optional)
 *  • expires     → "YYYY-MM-DD" last valid day (optional)
 *  • active      → false = code stops working everywhere
 * ─────────────────────────────────────────────────────────────
 */
import type { Category } from "./products";

export interface Coupon {
  code: string;
  label: string;
  percent?: number;
  flat?: number;
  minOrder?: number;
  maxDiscount?: number;
  categories?: Category[];
  expires?: string;
  active: boolean;
}

export const COUPONS: Coupon[] = [
  {
    code: "ELITE15",
    label: "15% OFF on your order",
    percent: 15,
    active: true,
  },
];

/** Popup shown when someone opens the website. */
export const PROMO_POPUP = {
  enabled: true,
  /** Must match a code in COUPONS above */
  couponCode: "ELITE15",
  eyebrow: "LIMITED TIME OFFER",
  title: "You unlocked a secret reward!",
  subtitle: "Use this code at checkout to get a discount on ranks, keys, coins & more.",
  /** Delay after the page opens (ms) */
  delayMs: 2200,
  /** Show again only after this many hours (0 = every visit) */
  showAgainAfterHours: 12,
};
