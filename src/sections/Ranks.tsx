import { Flame } from "lucide-react";
import { RANKS, type Product } from "@/config/products";
import { priceLabel } from "@/lib/helpers";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { PerksList, ProductActions, ProductVisual } from "@/components/store/ProductParts";
import { cn } from "@/utils/cn";

export function RankCard({ rank }: { rank: Product }) {
  const popular = !!rank.popular;
  return (
    <TiltCard
      className={cn(
        "group h-full overflow-hidden rounded-3xl border p-[1px]",
        popular ? "border-transparent" : "border-line hover:border-line2"
      )}
      style={
        popular
          ? { background: `linear-gradient(160deg, ${rank.color}, var(--accent) 50%, ${rank.color})`, boxShadow: `0 20px 60px -20px ${rank.color}` }
          : undefined
      }
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-bg2 p-6">
        {/* colour wash */}
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
          style={{ background: rank.color }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${rank.color}, transparent)` }} />

        {popular && (
          <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-300 to-accent px-3 py-1 text-[10px] font-extrabold tracking-widest text-black shadow-[0_0_20px_rgba(251,191,36,.5)]">
            <Flame className="h-3 w-3" /> {rank.badge}
          </span>
        )}

        <div className="pop-3d relative flex items-center gap-4">
          <ProductVisual product={rank} size="sm" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted">Rank</p>
            <h3 className="font-display text-2xl font-extrabold tracking-wide" style={{ color: rank.color }}>
              {rank.name}
            </h3>
          </div>
        </div>

        <div className="relative mt-6 flex items-end gap-2">
          {rank.price === null ? (
            <span className="font-display text-2xl font-extrabold text-muted">{priceLabel(rank.price)}</span>
          ) : (
            <>
              <span className="font-display text-4xl font-extrabold">{priceLabel(rank.price)}</span>
              <span className="mb-1.5 text-xs text-muted">one-time</span>
            </>
          )}
        </div>

        <div className="relative my-6 flex-1 rounded-2xl border border-line bg-card p-4">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Perks</p>
          <PerksList product={rank} compact />
        </div>

        <div className="relative">
          <ProductActions product={rank} />
        </div>
      </div>
    </TiltCard>
  );
}

export function Ranks() {
  return (
    <section id="ranks" className="relative py-16 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Normal Ranks"
          title="CHOOSE YOUR"
          accent="RANK"
          description="Unlock exclusive perks, cosmetics and status across ELITE SMP. Pick the rank that matches your ambition."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RANKS.map((r, i) => (
            <Reveal key={r.id} delay={(i % 3) * 80} className="h-full">
              <RankCard rank={r} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
