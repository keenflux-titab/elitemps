import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, Lock, CreditCard, Ticket, ShieldCheck, Info, ArrowRight, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { SITE } from "@/config/site";
import { formatINR, sanitize } from "@/lib/helpers";
import { encodeOrder, type StoredOrder } from "@/lib/order";
import { ProductVisual } from "@/components/store/ProductParts";
import { RedeemBox } from "@/components/store/RedeemBox";
import { DiscordIcon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

export type { StoredOrder };

export function CartPage() {
  const { lines, subtotal, count, setQty, remove, clear, couponCode, couponResult, discount, total, removeCoupon } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", discord: "", edition: "Java", note: "", agree: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Cart — ELITE SMP Store";
    return () => { document.title = "ELITE SMP — Official Minecraft Server & Store | play.elitesmp.fun"; };
  }, []);

  const validate = () => {
    const e: Record<string, string> = {};
    const u = sanitize(form.username, 32);
    if (!/^[A-Za-z0-9_. ]{3,32}$/.test(u)) e.username = "Enter a valid Minecraft username (3–32 letters, numbers, _ or .)";
    const d = sanitize(form.discord, 40);
    if (d.length < 2) e.discord = "Enter your Discord username so staff can find your ticket";
    if (!form.agree) e.agree = "Please confirm you understand the ticket-based purchase process";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!lines.length || !validate()) return;
    setSubmitting(true);
    const order: StoredOrder = {
      id: encodeOrder(lines.map((l) => ({ id: l.product.id, qty: l.qty })), discount > 0 ? couponCode : null),
      createdAt: Date.now(),
      username: sanitize(form.username, 32),
      discord: sanitize(form.discord, 40),
      edition: form.edition,
      note: sanitize(form.note, 150) || undefined,
      items: lines.map((l) => ({ id: l.product.id, name: l.product.name, qty: l.qty, price: l.product.price! })),
      subtotal,
      coupon: discount > 0 && couponCode ? couponCode : undefined,
      discount: discount > 0 ? discount : undefined,
      total,
    };
    // Stored only on this device — never sent to any server.
    try { localStorage.setItem(`elite-order-${order.id}`, JSON.stringify(order)); } catch { /* ignore */ }
    setTimeout(() => {
      clear();
      removeCoupon();
      toast("Order created", order.id);
      navigate(`/order/${order.id}`);
    }, 700);
  };

  if (!lines.length)
    return (
      <div className="container-x flex min-h-[75vh] flex-col items-center justify-center pt-28 text-center">
        <div className="relative grid h-24 w-24 place-items-center rounded-3xl border border-line bg-card">
          <div className="absolute inset-0 rounded-3xl bg-accent/10 blur-2xl" />
          <ShoppingBag className="relative h-10 w-10 text-accent" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-extrabold">Your cart is empty</h1>
        <p className="mt-2 max-w-sm text-muted">Browse ranks, keys and coins to power up your adventure on ELITE SMP.</p>
        <Link to="/store" className="btn btn-primary mt-6">Explore Store <ArrowRight className="h-4 w-4" /></Link>
        <RedeemBox className="mt-10 w-full max-w-3xl text-left" />
      </div>
    );

  return (
    <div className="container-x pb-24 pt-24 sm:pt-28 lg:pb-0">
      <h1 className="font-display text-3xl font-extrabold md:text-4xl">
        Shopping <span className="text-accent">Cart</span>
      </h1>
      <p className="mt-1 text-muted">{count} item{count !== 1 && "s"} in your cart</p>

      <RedeemBox className="mt-6" />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_400px]">
        {/* Lines */}
        <div className="space-y-3">
          {lines.map(({ product: p, qty }) => (
            <div key={p.id} className="glass flex gap-3 rounded-2xl p-3 sm:gap-4 sm:p-4">
              <Link to={`/product/${p.id}`} className="shrink-0"><ProductVisual product={p} size="sm" /></Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link to={`/product/${p.id}`} className="block truncate font-display font-extrabold hover:text-accent">{p.name}</Link>
                    <p className="text-xs text-muted">{formatINR(p.price!)} each{p.unitNote ? ` · ${p.unitNote}` : ""}</p>
                  </div>
                  <button onClick={() => { remove(p.id); toast("Removed from cart", p.name, "info"); }} className="-mr-1 -mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-lg text-muted hover:bg-rose-500/10 hover:text-rose-400 active:bg-rose-500/10" aria-label={`Remove ${p.name}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1 rounded-xl border border-line2 p-1">
                    <button onClick={() => setQty(p.id, qty - 1)} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-card2 active:bg-card2" aria-label={`Decrease ${p.name}`}><Minus className="h-4 w-4" /></button>
                    <input
                      value={qty}
                      onChange={(e) => setQty(p.id, Number(e.target.value.replace(/\D/g, "")) || 1)}
                      className="w-9 bg-transparent text-center font-bold outline-none"
                      inputMode="numeric"
                      aria-label={`${p.name} quantity`}
                    />
                    <button onClick={() => setQty(p.id, qty + 1)} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-card2 active:bg-card2" aria-label={`Increase ${p.name}`}><Plus className="h-4 w-4" /></button>
                  </div>
                  <p className="font-display text-lg font-extrabold">{formatINR(p.price! * qty)}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="flex justify-between pt-2 text-sm">
            <Link to="/store" className="font-semibold text-muted hover:text-accent">← Continue shopping</Link>
            <button onClick={() => { clear(); toast("Cart cleared", undefined, "info"); }} className="font-semibold text-muted hover:text-rose-400">Clear cart</button>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#5865f2]/30 bg-[#5865f2]/10 p-5 text-sm">
            <Ticket className="mt-0.5 h-5 w-5 shrink-0 text-[#8b95ff]" />
            <div>
              <p className="font-bold">Purchase Instructions</p>
              <p className="mt-1 text-muted">Want to buy something? Create a ticket on our official Discord server. Generate your order to get an Order Code that lists everything in your cart — paste it in your ticket so staff instantly know what you want.</p>
              <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-discord btn-sm mt-3"><DiscordIcon className="h-4 w-4" /> Create Ticket to Buy</a>
            </div>
          </div>
        </div>

        {/* Mobile: sticky total bar */}
        <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 border-t border-line bg-[color-mix(in_srgb,var(--bg-2)_96%,transparent)] px-4 py-2.5 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
            <div className="leading-tight">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted">Total · {count} item{count !== 1 && "s"}</p>
              <p className="font-display text-xl font-extrabold text-accent">
                {formatINR(total)}
                {discount > 0 && <span className="ml-1.5 text-xs font-semibold text-muted line-through">{formatINR(subtotal)}</span>}
              </p>
            </div>
            <button type="button" onClick={() => document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" })} className="btn btn-primary px-5">
              Checkout <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Summary + checkout */}
        <form id="checkout" onSubmit={submit} className="glass-strong h-fit scroll-mt-24 rounded-3xl p-5 sm:p-6 lg:sticky lg:top-24" noValidate>
          <h2 className="font-display text-xl font-extrabold">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            {lines.map((l) => (
              <div key={l.product.id} className="flex justify-between gap-3">
                <span className="truncate text-muted">{l.qty} × {l.product.name}</span>
                <span className="font-semibold">{formatINR(l.product.price! * l.qty)}</span>
              </div>
            ))}
          </div>
          <div className="my-4 border-t border-dashed border-line2" />
          <div className="flex justify-between text-sm"><span className="text-muted">Subtotal</span><span>{formatINR(subtotal)}</span></div>
          {discount > 0 && (
            <div className="mt-1 flex justify-between text-sm font-semibold text-accent">
              <span className="flex items-center gap-1.5"><Tag className="h-3.5 w-3.5" /> Discount ({couponCode})</span>
              <span>−{formatINR(discount)}</span>
            </div>
          )}
          {couponCode && !couponResult.valid && couponResult.reason && (
            <p className="mt-1 text-xs text-amber-400">{couponCode}: {couponResult.reason}</p>
          )}
          <div className="mt-1 flex justify-between text-sm"><span className="text-muted">Fees</span><span>₹0</span></div>
          <div className="mt-3 flex items-end justify-between">
            <span className="font-bold">Total</span>
            <span className="text-right">
              {discount > 0 && <span className="mr-2 text-sm text-muted line-through">{formatINR(subtotal)}</span>}
              <span className="font-display text-3xl font-extrabold text-accent">{formatINR(total)}</span>
            </span>
          </div>
          {discount > 0 && <p className="mt-2 rounded-lg bg-accent/10 py-1.5 text-center text-xs font-bold text-accent">🎉 You're saving {formatINR(discount)}!</p>}

          <div className="mt-6 space-y-3">
            <Field label="Minecraft Username" error={errors.username}>
              <input className="input" value={form.username} maxLength={32} autoComplete="off" placeholder="e.g. Steve_123" onChange={(e) => setForm({ ...form, username: e.target.value })} />
            </Field>
            <Field label="Discord Username" error={errors.discord}>
              <input className="input" value={form.discord} maxLength={40} autoComplete="off" placeholder="e.g. steve#0001 or steve" onChange={(e) => setForm({ ...form, discord: e.target.value })} />
            </Field>
            <Field label="Note for staff (optional)">
              <textarea className="input min-h-[70px] resize-none" value={form.note} maxLength={150} placeholder="e.g. Gift for my friend Alex_99" onChange={(e) => setForm({ ...form, note: e.target.value })} />
            </Field>
            <Field label="Edition">
              <div className="grid grid-cols-2 gap-2">
                {["Java", "Bedrock / PE"].map((ed) => (
                  <button type="button" key={ed} onClick={() => setForm({ ...form, edition: ed })} className={cn("rounded-xl border py-2.5 text-sm font-bold transition", form.edition === ed ? "border-accent bg-accent/10 text-accent" : "border-line2 text-muted")}>
                    {ed}
                  </button>
                ))}
              </div>
            </Field>
          </div>

          {/* Payment (disabled) */}
          <div className="mt-5 rounded-2xl border border-line bg-card p-4">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-sm font-bold"><CreditCard className="h-4 w-4" /> Online Payment</p>
              <span className="rounded-md bg-amber-400/15 px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-amber-400">COMING SOON</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 opacity-50">
              {["UPI", "Card", "Wallet"].map((m) => (
                <div key={m} className="rounded-lg border border-line py-2 text-center text-xs font-semibold">{m}</div>
              ))}
            </div>
            <button type="button" disabled className="btn btn-ghost mt-3 w-full"><Lock className="h-4 w-4" /> Pay Online — Disabled</button>
            <p className="mt-2 flex gap-1.5 text-[11px] text-muted"><Info className="mt-0.5 h-3 w-3 shrink-0" /> Online payments are not active yet. No payment is collected on this website.</p>
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-2 text-xs text-muted">
            <input type="checkbox" checked={form.agree} onChange={(e) => setForm({ ...form, agree: e.target.checked })} className="mt-0.5 accent-[var(--accent)]" />
            I understand purchases are completed through a ticket on the official ELITE SMP Discord server.
          </label>
          {errors.agree && <p className="mt-1 text-xs text-rose-400">{errors.agree}</p>}

          <button type="submit" disabled={submitting} className="btn btn-primary mt-5 w-full py-4">
            {submitting ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" /> : <Ticket className="h-4 w-4" />}
            {submitting ? "Creating order…" : "Generate My Order"}
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted"><ShieldCheck className="h-3.5 w-3.5 text-accent" /> Your details stay on this device. We never ask for passwords.</p>
        </form>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-muted">{label}</p>
      {children}
      {error && <p className="mt-1 text-xs text-rose-400">{error}</p>}
    </div>
  );
}
