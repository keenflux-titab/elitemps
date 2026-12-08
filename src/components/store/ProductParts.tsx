import { Link } from "react-router-dom";
import { Eye, ShoppingCart, Ticket } from "lucide-react";
import type { Product } from "@/config/products";
import { SITE } from "@/config/site";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { Icon } from "@/components/ui/Icon";
import { Coin, PixelKey } from "@/components/ui/Graphics";
import { cn } from "@/utils/cn";

/** Renders the visual for any product: custom image, key, coin stack, or rank icon. */
export function ProductVisual({ product, size = "md" }: { product: Product; size?: "sm" | "md" | "lg" }) {
  const dims = { sm: "h-12 w-12", md: "h-20 w-20", lg: "h-36 w-36" }[size];
  const icon = { sm: "h-6 w-6", md: "h-9 w-9", lg: "h-16 w-16" }[size];
  if (product.image) return <img src={product.image} alt={product.name} className={cn(dims, "object-contain")} loading="lazy" />;
  if (product.category === "keys")
    return (
      <div className={cn(dims, "relative grid place-items-center")}>
        <div className="absolute inset-0 rounded-full blur-2xl opacity-60" style={{ background: product.color }} />
        <PixelKey color={product.color} className="relative h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,.5)]" />
      </div>
    );
  if (product.category === "coins")
    return (
      <div className={cn(dims, "relative")}>
        <div className="absolute inset-0 rounded-full bg-yellow-400/40 blur-2xl" />
        <Coin className="absolute inset-0 h-full w-full" />
      </div>
    );
  return (
    <div
      className={cn(dims, "relative grid place-items-center rounded-2xl border")}
      style={{
        background: `linear-gradient(145deg, ${product.color}33, ${product.color}0d)`,
        borderColor: `${product.color}55`,
        boxShadow: `0 0 40px -8px ${product.color}88, inset 0 1px 0 rgba(255,255,255,.15)`,
      }}
    >
      <Icon name={product.icon} className={icon} style={{ color: product.color }} strokeWidth={1.8} />
    </div>
  );
}

export function PerksList({ product, compact = false }: { product: Product; compact?: boolean }) {
  if (product.perks.length)
    return (
      <ul className="space-y-2 text-sm">
        {product.perks.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: product.color }} />
            {p}
          </li>
        ))}
      </ul>
    );
  const label = product.category === "keys" ? "Rewards" : "Perks";
  return (
    <div className="space-y-2" aria-label={`${label} coming soon`}>
      {Array.from({ length: compact ? 3 : 4 }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full opacity-60" style={{ background: product.color }} />
          <span className="h-2 rounded-full bg-line2" style={{ width: `${85 - i * 14}%` }} />
        </div>
      ))}
      <p className="pt-1 text-[11px] font-semibold uppercase tracking-widest text-muted">{label} announced soon</p>
    </div>
  );
}

export function TicketButton({ className, label = "Create Ticket to Buy" }: { className?: string; label?: string }) {
  return (
    <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className={cn("btn btn-ghost btn-sm", className)}>
      <Ticket className="h-4 w-4" /> {label}
    </a>
  );
}

export function useAddToCart() {
  const { add } = useCart();
  const { toast } = useToast();
  return (p: Product, qty = 1) => {
    add(p.id, qty);
    toast("Added to cart", `${qty > 1 ? qty + " × " : ""}${p.name}`);
  };
}

/** Standard action group used by every product card. */
export function ProductActions({ product, accent }: { product: Product; accent?: string }) {
  const addToCart = useAddToCart();
  const viewLabel = product.category === "keys" ? "View Rewards" : product.category === "coins" ? "Details" : "View Perks";
  if (product.price === null)
    return (
      <div className="space-y-2">
        <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-discord w-full py-3">
          <Ticket className="h-4 w-4" /> Create Ticket to Buy
        </a>
        <Link to={`/product/${product.id}`} className="btn btn-ghost btn-sm w-full">
          <Eye className="h-4 w-4" /> {viewLabel}
        </Link>
        <p className="text-center text-[11px] text-muted">Price shared by staff in your ticket</p>
      </div>
    );
  return (
    <div className="space-y-2">
      <div className="flex gap-2 sm:flex-col">
        <button
          onClick={() => addToCart(product)}
          className="btn btn-primary min-h-12 flex-1 py-3 sm:w-full"
          style={accent ? { background: `linear-gradient(135deg, ${accent}, ${accent}bb)`, color: "#050607" } : undefined}
        >
          <ShoppingCart className="h-4 w-4" /> Purchase Now
        </button>
        <Link to={`/product/${product.id}`} className="btn btn-ghost btn-sm min-h-12 shrink-0 px-4 sm:min-h-0 sm:w-full" aria-label={`${viewLabel} — ${product.name}`}>
          <Eye className="h-4 w-4" /> <span className="sm:hidden">{product.category === "keys" ? "Rewards" : "Perks"}</span><span className="hidden sm:inline">{viewLabel}</span>
        </Link>
      </div>
      <a
        href={SITE.discordInvite}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-sm min-h-11 w-full border border-[#5865f2]/40 bg-[#5865f2]/10 text-[#8b95ff] hover:bg-[#5865f2] hover:text-white"
      >
        <Ticket className="h-4 w-4" /> Create Ticket to Buy
      </a>
    </div>
  );
}
