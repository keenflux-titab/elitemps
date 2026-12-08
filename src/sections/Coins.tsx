import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingCart, Sparkles, Ticket } from "lucide-react";
import { COINS } from "@/config/products";
import { SITE } from "@/config/site";
import { formatINR } from "@/lib/helpers";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Coin } from "@/components/ui/Graphics";
import { useAddToCart } from "@/components/store/ProductParts";
import { cn } from "@/utils/cn";

export function Coins() {
  const [index, setIndex] = useState(COINS.length - 1);
  const [qty, setQty] = useState(1);
  const addToCart = useAddToCart();
  const pack = COINS[index];
  const stack = Math.min(7, index + 2);

  return (
    <section id="coins" className="relative overflow-hidden py-16 md:py-32">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/[0.06] blur-[120px]" />
      <div className="container-x">
        <SectionHeader
          eyebrow="In-Game Currency"
          title="ELITE"
          accent="COINS"
          description="Spend coins in-game across ELITE SMP. Choose your bundle — 1,000 Coins is our best value pack."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Selector */}
          <Reveal className="lg:col-span-3">
            <div className="glass relative h-full overflow-hidden rounded-3xl p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Select bundle</p>
              <div className="mt-4 grid grid-cols-5 gap-2">
                {COINS.map((c, i) => (
                  <button
                    key={c.id}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "relative rounded-xl border px-1 py-3 text-center transition-all",
                      i === index
                        ? "border-yellow-400/70 bg-yellow-400/10 shadow-[0_0_24px_-6px_rgba(250,204,21,.6)]"
                        : "border-line hover:border-line2 hover:bg-card2"
                    )}
                    aria-pressed={i === index}
                  >
                    {c.popular && (
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-yellow-300 to-accent px-1.5 py-0.5 text-[8px] font-extrabold tracking-wider text-black">
                        BEST
                      </span>
                    )}
                    <span className="block font-display text-sm font-extrabold sm:text-base">{c.amount!.toLocaleString("en-IN")}</span>
                    <span className="block text-[10px] text-muted sm:text-xs">{formatINR(c.price!)}</span>
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <input
                  type="range"
                  min={0}
                  max={COINS.length - 1}
                  value={index}
                  onChange={(e) => setIndex(Number(e.target.value))}
                  className="w-full accent-yellow-400"
                  aria-label="Coin bundle"
                />
                <div className="mt-1 flex justify-between text-[10px] font-semibold text-muted">
                  <span>100</span>
                  <span>1,000</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-card p-4">
                <div>
                  <p className="text-xs text-muted">Quantity</p>
                  <div className="mt-1 flex items-center gap-2">
                    <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-9 w-9 place-items-center rounded-lg border border-line2 hover:border-accent hover:text-accent" aria-label="Decrease quantity">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center font-display text-lg font-extrabold">{qty}</span>
                    <button onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid h-9 w-9 place-items-center rounded-lg border border-line2 hover:border-accent hover:text-accent" aria-label="Increase quantity">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted">{(pack.amount! * qty).toLocaleString("en-IN")} coins total</p>
                  <p className="font-display text-3xl font-extrabold text-yellow-400">{formatINR(pack.price! * qty)}</p>
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <button onClick={() => addToCart(pack, qty)} className="btn btn-primary">
                  <ShoppingCart className="h-4 w-4" /> Purchase Now
                </button>
                <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <Ticket className="h-4 w-4" /> Create Ticket to Buy
                </a>
              </div>
              <Link to={`/product/${pack.id}`} className="mt-3 block text-center text-xs font-semibold text-muted hover:text-accent">
                View bundle details →
              </Link>
            </div>
          </Reveal>

          {/* Preview */}
          <Reveal delay={120} className="lg:col-span-2">
            <div className="relative flex h-full min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-yellow-400/30 bg-gradient-to-b from-yellow-400/[0.12] to-transparent p-8 text-center">
              {pack.popular && (
                <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-yellow-300 to-accent px-3 py-1 text-[10px] font-extrabold tracking-widest text-black">
                  <Sparkles className="h-3 w-3" /> {pack.badge}
                </span>
              )}
              <div className="relative h-44 w-44">
                <div className="absolute inset-0 rounded-full bg-yellow-400/30 blur-3xl animate-glow" />
                {Array.from({ length: stack }).map((_, i) => (
                  <Coin
                    key={i}
                    className="absolute left-1/2 h-28 w-28 transition-all duration-500"
                    style={{
                      bottom: `${i * 9}px`,
                      transform: `translateX(calc(-50% + ${(i % 2 ? 1 : -1) * (i * 1.5)}px)) rotate(${(i - stack / 2) * 6}deg)`,
                      filter: `brightness(${0.75 + (i / stack) * 0.35})`,
                    }}
                  />
                ))}
              </div>
              <p key={pack.id} className="animate-fade-up mt-8 font-display text-5xl font-extrabold text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,.45)]">
                {pack.amount!.toLocaleString("en-IN")}
              </p>
              <p className="font-pixel text-sm tracking-widest text-muted">ELITE COINS</p>
              <p className="mt-3 text-sm text-muted">
                {formatINR(pack.price!)} per bundle · ₹1 = 10 coins
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
