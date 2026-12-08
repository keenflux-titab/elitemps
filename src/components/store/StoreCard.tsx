import { Link } from "react-router-dom";
import { Flame, Package, Zap } from "lucide-react";
import { CATEGORIES, type Product } from "@/config/products";
import { priceLabel } from "@/lib/helpers";
import { TiltCard } from "@/components/ui/TiltCard";
import { ProductActions, ProductVisual } from "./ProductParts";

export function StoreCard({ product: p }: { product: Product }) {
  const cat = CATEGORIES.find((c) => c.id === p.category)!;
  return (
    <TiltCard max={7} className="group h-full rounded-3xl">
      <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-bg2 p-5 transition-colors group-hover:border-line2">
        <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-45" style={{ background: p.color }} />
        <div className="relative flex items-start justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">{cat.short}</span>
          <div className="flex flex-wrap justify-end gap-1">
            {p.badge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-300 to-accent px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-black">
                <Flame className="h-3 w-3" /> {p.badge}
              </span>
            )}
            {p.op && (
              <span className="inline-flex items-center gap-1 rounded-md border border-amber-300/50 bg-amber-400/15 px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider text-amber-300">
                <Zap className="h-3 w-3 fill-current" /> WITH OP
              </span>
            )}
            {p.rarity && (
              <span className="rounded-full px-2 py-0.5 text-[9px] font-extrabold tracking-wider" style={{ color: p.color, background: `${p.color}1f` }}>{p.rarity}</span>
            )}
          </div>
        </div>

        <Link to={`/product/${p.id}`} className="pop-3d relative mx-auto my-6 block transition-transform duration-500 group-hover:scale-110">
          <ProductVisual product={p} size="md" />
        </Link>

        <Link to={`/product/${p.id}`} className="relative">
          <h3 className="font-display text-lg font-extrabold leading-tight" style={{ color: p.category === "coins" ? undefined : p.color }}>
            {p.name}
          </h3>
        </Link>
        <div className="relative mt-1 flex items-center gap-2">
          <span className="font-display text-2xl font-extrabold">{priceLabel(p.price)}</span>
          {p.unitNote && (
            <span className="inline-flex items-center gap-1 rounded-md bg-card2 px-1.5 py-0.5 text-[10px] font-bold uppercase text-muted">
              <Package className="h-3 w-3" /> {p.unitNote}
            </span>
          )}
        </div>
        {p.description && <p className="relative mt-2 text-xs text-muted line-clamp-3">{p.description}</p>}

        <div className="relative mt-5 flex-1" />
        <div className="relative">
          <ProductActions product={p} />
        </div>
      </div>
    </TiltCard>
  );
}
