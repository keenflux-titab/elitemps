import { Package } from "lucide-react";
import { KEYS, type Product } from "@/config/products";
import { formatINR } from "@/lib/helpers";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { ProductActions, ProductVisual } from "@/components/store/ProductParts";

export function KeyCard({ k }: { k: Product }) {
  return (
    <TiltCard max={10} className="group h-full rounded-3xl">
      <div
        className="relative flex h-full flex-col overflow-hidden rounded-3xl border bg-bg2 p-6 text-center transition-shadow duration-500"
        style={{ borderColor: `${k.color}40`, boxShadow: `0 30px 70px -40px ${k.color}` }}
      >
        <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(circle at 50% 30%, ${k.color}30, transparent 60%)` }} />
        <div className="pointer-events-none absolute left-1/2 top-[22%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed opacity-40 animate-spin-slow" style={{ borderColor: k.color }} />

        <span
          className="relative mx-auto rounded-full px-3 py-1 text-[10px] font-extrabold tracking-[0.25em]"
          style={{ color: k.color, background: `${k.color}1f`, border: `1px solid ${k.color}55` }}
        >
          {k.rarity}
        </span>

        <div className="pop-3d relative mx-auto my-6 animate-float transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-8deg]">
          <ProductVisual product={k} size="lg" />
        </div>

        <h3 className="relative font-display text-2xl font-extrabold" style={{ color: k.color }}>{k.name}</h3>
        <div className="relative mt-2 flex items-center justify-center gap-2">
          <span className="font-display text-3xl font-extrabold">{formatINR(k.price!)}</span>
          <span className="inline-flex items-center gap-1 rounded-md bg-card2 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted">
            <Package className="h-3 w-3" /> {k.unitNote}
          </span>
        </div>

        <div className="relative mt-6 flex-1" />
        <div className="relative">
          <ProductActions product={k} accent={k.color} />
        </div>
      </div>
    </TiltCard>
  );
}

export function Keys() {
  return (
    <section id="keys" className="relative py-16 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Crate Keys"
          title="MYSTERY"
          accent="KEYS"
          description={
            <>
              Open crates at spawn and discover powerful loot. <span className="font-semibold text-fg">All keys are sold in packs of 4.</span>
            </>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KEYS.map((k, i) => (
            <Reveal key={k.id} delay={i * 90} className="h-full">
              <KeyCard k={k} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
