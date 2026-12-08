import { CATEGORIES, getProduct, getProductBySku, type Product } from "@/config/products";
import { SITE } from "@/config/site";
import { formatINR } from "./helpers";
import { evaluateCoupon, type CouponResult } from "./coupons";

export interface OrderItem {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export interface StoredOrder {
  id: string;
  createdAt: number;
  username: string;
  discord: string;
  edition: string;
  note?: string;
  items: OrderItem[];
  subtotal?: number;
  coupon?: string;
  discount?: number;
  total: number;
}

/* ─────────────────────────────────────────────────────────────
 *  ORDER CODE FORMAT  (readable by staff without any tools)
 *
 *    ELITE - GODx1 - KCOCx2 - C1000x1 - 7KQ4
 *    prefix  item    item     item      check
 *
 *  • Every item = <SKU>x<QTY>  (SKUs are listed in src/config/products.ts
 *    and on the Staff Order Lookup page)
 *  • Optional discount part = %<CODE>  e.g. %ELITE15
 *  • The last 4 characters are a checksum that catches typos / edits.
 * ───────────────────────────────────────────────────────────── */

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWYZ23456789"; // no 0/O, 1/I/L, X

function checksum(input: string) {
  // FNV-1a 32-bit → 4 readable characters
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  let out = "";
  for (let i = 0; i < 4; i++) {
    out += ALPHABET[h % ALPHABET.length];
    h = Math.floor(h / ALPHABET.length);
  }
  return out;
}

const canonical = (parts: string[]) => parts.map((p) => p.toUpperCase()).join("-");

/** Build the order code from cart lines. */
export function encodeOrder(items: { id: string; qty: number }[], coupon?: string | null) {
  const parts = items
    .map((it) => {
      const p = getProduct(it.id);
      return p ? `${p.sku}x${it.qty}` : null;
    })
    .filter(Boolean) as string[];
  if (coupon) parts.push(`%${coupon.toUpperCase()}`);
  return `ELITE-${parts.join("-")}-${checksum(canonical(parts))}`;
}

export interface DecodedLine {
  sku: string;
  qty: number;
  product?: Product;
}

export interface DecodedOrder {
  code: string;
  lines: DecodedLine[];
  unknown: string[];
  checksumOk: boolean;
  subtotal: number;
  coupon?: string;
  couponResult?: CouponResult;
  discount: number;
  total: number;
  itemCount: number;
}

/** Finds an order code inside any pasted text (e.g. the full Discord message). */
export function extractOrderCode(text: string) {
  const m = text.toUpperCase().match(/ELITE(?:-[A-Z0-9]+X\d{1,3})+(?:-%[A-Z0-9]+)?-[A-Z0-9]{4}/);
  return m ? m[0] : null;
}

/** Decode an order code back into products, quantities and the total. */
export function decodeOrder(input: string): DecodedOrder | null {
  const code = extractOrderCode(input.replace(/[\s`*]/g, ""));
  if (!code) return null;
  const segs = code.split("-");
  const check = segs.pop()!;
  const parts = segs.slice(1);
  const lines: DecodedLine[] = [];
  const unknown: string[] = [];
  let coupon: string | undefined;
  for (const part of parts) {
    if (part.startsWith("%")) {
      coupon = part.slice(1);
      continue;
    }
    const m = part.match(/^([A-Z0-9]+)X(\d{1,3})$/);
    if (!m) {
      unknown.push(part);
      continue;
    }
    const product = getProductBySku(m[1]);
    if (!product) unknown.push(m[1]);
    lines.push({ sku: m[1], qty: Number(m[2]), product });
  }
  const subtotal = lines.reduce((a, l) => a + (l.product?.price ?? 0) * l.qty, 0);
  const couponResult = coupon ? evaluateCoupon(coupon, lines) : undefined;
  const discount = couponResult?.valid ? couponResult.discount : 0;
  return {
    code: [segs[0], ...parts.map((p) => (p.startsWith("%") ? p : p.replace(/X(\d+)$/, "x$1"))), check].join("-"),
    lines,
    unknown,
    checksumOk: checksum(canonical(parts)) === check,
    subtotal,
    coupon,
    couponResult,
    discount,
    total: subtotal - discount,
    itemCount: lines.reduce((a, l) => a + l.qty, 0),
  };
}

/** Public link that opens the Staff Order Lookup page with the code pre-filled. */
export function lookupUrl(code: string) {
  const base = typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";
  return `${base}#/order-lookup?code=${encodeURIComponent(code)}`;
}

export const formatOrderDate = (ts: number) =>
  new Date(ts).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** Human-friendly item description, e.g. "GOD Rank", "Cockroach Key (Pack of 4)" + category. */
export function describeProduct(p: Product | undefined, fallbackName = "Unknown item") {
  if (!p) return { name: fallbackName, category: "Unknown" };
  const category = CATEGORIES.find((c) => c.id === p.category)?.label ?? "";
  let name = p.name;
  if (p.category === "ranks" && !/rank$/i.test(name)) name = `${name} Rank`;
  if (p.unitNote) name = `${name} (${p.unitNote})`;
  return { name, category };
}

export const describeItem = (item: OrderItem) => describeProduct(getProduct(item.id), item.name);

/** Discord-ready purchase message (Discord markdown). */
export function buildOrderMessage(o: StoredOrder) {
  const line = "━━━━━━━━━━━━━━━━━━━━━━";
  const items = o.items.map((it, i) => {
    const d = describeItem(it);
    const sku = getProduct(it.id)?.sku ?? "?";
    return `**${i + 1}.** ${d.name} — ${d.category} \`${sku}\`\n     Qty: **${it.qty}** × ${formatINR(it.price)} = **${formatINR(it.price * it.qty)}**`;
  });
  const totalQty = o.items.reduce((a, i) => a + i.qty, 0);

  return [
    `🛒 **${SITE.name} — PURCHASE REQUEST**`,
    line,
    `🧾 **Order Code:** \`${o.id}\``,
    `📅 **Date:** ${formatOrderDate(o.createdAt)}`,
    "",
    `👤 **PLAYER DETAILS**`,
    `• Minecraft IGN: **${o.username}**`,
    `• Discord: **${o.discord}**`,
    `• Edition: **${o.edition}**`,
    "",
    `📦 **I WANT TO BUY** (${totalQty} item${totalQty !== 1 ? "s" : ""})`,
    ...items,
    "",
    ...(o.coupon && o.discount
      ? [`🧮 Subtotal: ${formatINR(o.subtotal ?? o.total + o.discount)}`, `🏷️ Discount code **${o.coupon}**: **−${formatINR(o.discount)}**`]
      : []),
    `💰 **TOTAL TO PAY: ${formatINR(o.total)}**`,
    ...(o.note ? ["", `📝 **Note:** ${o.note}`] : []),
    line,
    `⏳ Payment status: **Pending** — waiting for staff to share payment details.`,
    `🔎 Staff check: ${lookupUrl(o.id)}`,
  ].join("\n");
}
