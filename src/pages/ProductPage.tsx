import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingCart, Ticket, Zap, AlertTriangle, Package, Mail, ShieldCheck, Zap as Bolt, Headset } from "lucide-react";
import { ALL_PRODUCTS, CATEGORIES, getProduct } from "@/config/products";
import { SITE } from "@/config/site";
import { formatINR, priceLabel } from "@/lib/helpers";
import { PerksList, ProductVisual, useAddToCart } from "@/components/store/ProductParts";
import { StoreCard } from "@/components/store/StoreCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { NotFound } from "./NotFound";

export function ProductPage() {
  const { id = "" } = useParams();
  const product = getProduct(id);
  const [qty, setQty] = useState(1);
  const addToCart = useAddToCart();
  const navigate = useNavigate();

  useEffect(() => {
    setQty(1);
    if (product) document.title = `${product.name} — ELITE SMP Store`;
    return () => { document.title = "ELITE SMP — Official Minecraft Server & Store | play.elitesmp.fun"; };
  }, [product]);

  if (!product) return <NotFound />;
  const p = product;
  const cat = CATEGORIES.find((c) => c.id === p.category)!;
  const related = ALL_PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  const perksLabel = p.category === "keys" ? "Rewards" : p.category === "coins" ? "Bundle Details" : "Perks";

  return (
    <div className="pt-28">
      <div className="container-x">
        <nav className="flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
          <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1 hover:text-accent"><ArrowLeft className="h-4 w-4" /> Back</button>
          <span>/</span>
          <Link to="/store" className="hover:text-accent">Store</Link>
          <span>/</span>
          <Link to={`/store?cat=${p.category}`} className="hover:text-accent">{cat.label}</Link>
          <span>/</span>
          <span className="truncate text-fg">{p.name}</span>
        </nav>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Visual */}
          <TiltCard max={8} className="rounded-[2rem]">
            <div className="relative flex aspect-[4/3] max-h-[560px] w-full items-center justify-center overflow-hidden rounded-[2rem] sm:aspect-square border border-line bg-bg2">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
              <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(circle at 50% 45%, ${p.color}40, transparent 60%)` }} />
              <div className="pointer-events-none absolute h-72 w-72 rounded-full border border-dashed opacity-40 animate-spin-slow" style={{ borderColor: p.color }} />
              <div className="pop-3d relative animate-float scale-90 sm:scale-125">
                <ProductVisual product={p} size="lg" />
              </div>
              {p.badge && <span className="absolute left-5 top-5 rounded-full bg-gradient-to-r from-amber-300 to-accent px-3 py-1 text-[10px] font-extrabold tracking-widest text-black">{p.badge}</span>}
              {p.rarity && <span className="absolute right-5 top-5 rounded-full px-3 py-1 text-[10px] font-extrabold tracking-widest" style={{ color: p.color, background: `${p.color}22`, border: `1px solid ${p.color}55` }}>{p.rarity}</span>}
            </div>
          </TiltCard>

          {/* Info */}
          <div>
            <span className="chip text-accent">{cat.label}</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold md:text-5xl" style={{ color: p.category === "ranks" || p.category === "staff" || p.category === "keys" ? p.color : undefined }}>
              {p.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {p.op && (
                <span className="inline-flex items-center gap-1 rounded-md border border-amber-300/50 bg-amber-400/15 px-2 py-1 text-[11px] font-extrabold tracking-wider text-amber-300"><Zap className="h-3 w-3 fill-current" /> WITH OP RANKS</span>
              )}
              {p.unitNote && <span className="inline-flex items-center gap-1 rounded-md bg-card2 px-2 py-1 text-[11px] font-bold uppercase text-muted"><Package className="h-3 w-3" /> {p.unitNote}</span>}
            </div>
            <p className="mt-5 font-display text-5xl font-extrabold">{priceLabel(p.price)}</p>
            <p className="mt-3 text-muted">{p.description ?? cat.description}</p>

            {p.category === "staff" && (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/[0.07] p-4 text-sm">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                Staff ranks are subject to server approval and permissions.
              </div>
            )}

            <div className="glass mt-6 rounded-2xl p-5">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-muted">{perksLabel}</p>
              {p.category === "coins" ? (
                <p className="text-sm">{p.amount?.toLocaleString("en-IN")} Elite Coins credited to your in-game account after the order is verified.</p>
              ) : (
                <PerksList product={p} />
              )}
            </div>

            {p.price !== null ? (
              <>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-1 rounded-xl border border-line2 p-1">
                    <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-card2" aria-label="Decrease quantity"><Minus className="h-4 w-4" /></button>
                    <span className="w-10 text-center font-display text-lg font-extrabold" aria-live="polite">{qty}</span>
                    <button onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-card2" aria-label="Increase quantity"><Plus className="h-4 w-4" /></button>
                  </div>
                  <p className="text-sm text-muted">Total: <span className="font-display text-xl font-extrabold text-fg">{formatINR(p.price * qty)}</span></p>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <button onClick={() => addToCart(p, qty)} className="btn btn-primary py-4"><ShoppingCart className="h-4 w-4" /> Purchase Now</button>
                  <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-discord py-4"><Ticket className="h-4 w-4" /> Create Ticket to Buy</a>
                </div>
              </>
            ) : (
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Price enquiry — " + p.name)}`} className="btn btn-ghost py-4"><Mail className="h-4 w-4" /> Ask by Email</a>
                <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-discord py-4"><Ticket className="h-4 w-4" /> Create Ticket to Buy</a>
              </div>
            )}

            <div className="mt-6 grid grid-cols-3 gap-3 text-center text-[11px] text-muted">
              <div className="rounded-xl border border-line p-3"><ShieldCheck className="mx-auto mb-1 h-5 w-5 text-accent" /> Verified by staff</div>
              <div className="rounded-xl border border-line p-3"><Bolt className="mx-auto mb-1 h-5 w-5 text-accent" /> In-game delivery</div>
              <div className="rounded-xl border border-line p-3"><Headset className="mx-auto mb-1 h-5 w-5 text-accent" /> Discord support</div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-2xl font-extrabold">More in {cat.label}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => <StoreCard key={r.id} product={r} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
