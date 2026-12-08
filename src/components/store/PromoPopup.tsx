import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Copy, Check, X, ShoppingBag, Sparkles, Gift } from "lucide-react";
import { PROMO_POPUP } from "@/config/coupons";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { couponBadge, findCoupon } from "@/lib/coupons";
import { formatINR } from "@/lib/helpers";
import { OPEN_PROMO_EVENT } from "@/lib/events";

const SEEN_KEY = "elite-promo-seen";
const COLORS = ["#22e57a", "#facc15", "#ff73fa", "#38bdf8", "#f97316", "#ffffff"];

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        left: Math.random() * 100,
        color: COLORS[i % COLORS.length],
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 10,
        t: 2.4 + Math.random() * 2.2,
        delay: Math.random() * 0.6,
        dx: (Math.random() - 0.5) * 200,
        rot: 360 + Math.random() * 720,
        round: Math.random() > 0.7,
      })),
    []
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-[151] overflow-hidden" aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti"
          style={{
            left: `${p.left}%`,
            width: p.w,
            height: p.round ? p.w : p.h,
            background: p.color,
            borderRadius: p.round ? "50%" : 2,
            ["--t" as string]: `${p.t}s`,
            ["--delay" as string]: `${p.delay}s`,
            ["--dx" as string]: `${p.dx}px`,
            ["--rot" as string]: `${p.rot}deg`,
          }}
        />
      ))}
    </div>
  );
}

export function PromoPopup() {
  const coupon = findCoupon(PROMO_POPUP.couponCode);
  const usable = !!coupon && coupon.active && (!coupon.expires || Date.now() <= new Date(coupon.expires + "T23:59:59").getTime());
  const [open, setOpen] = useState(false);
  const [burst, setBurst] = useState(0);
  const [copied, setCopied] = useState(false);
  const { copy, toast } = useToast();
  const { applyCoupon, couponCode } = useCart();
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDivElement>(null);

  const show = useCallback(() => {
    setOpen(true);
    setBurst((b) => b + 1);
  }, []);

  // Auto-open on first visit (respecting the "show again after" window)
  useEffect(() => {
    if (!PROMO_POPUP.enabled || !usable) return;
    let seen = 0;
    try { seen = Number(localStorage.getItem(SEEN_KEY) || 0); } catch { /* ignore */ }
    const windowMs = PROMO_POPUP.showAgainAfterHours * 3600_000;
    if (windowMs > 0 && Date.now() - seen < windowMs) return;
    const t = setTimeout(show, PROMO_POPUP.delayMs);
    return () => clearTimeout(t);
  }, [usable, show]);

  // Opened from the mobile bottom bar
  useEffect(() => {
    window.addEventListener(OPEN_PROMO_EVENT, show);
    return () => window.removeEventListener(OPEN_PROMO_EVENT, show);
  }, [show]);

  const close = useCallback(() => {
    setOpen(false);
    try { localStorage.setItem(SEEN_KEY, String(Date.now())); } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  if (!PROMO_POPUP.enabled || !usable || !coupon) return null;

  const onCopy = () => {
    copy(coupon.code, "Discount code copied!");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const onApply = () => {
    const res = applyCoupon(coupon.code);
    if (res.ok) toast("Discount activated 🎉", `${coupon.code} will be applied at checkout`);
    close();
    navigate("/store");
  };

  const alreadyApplied = couponCode === coupon.code;

  return (
    <>
      {/* Floating re-open button */}
      {!open && (
        <button
          onClick={show}
          className="group fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-4 z-[39] hidden items-center lg:flex gap-2 rounded-full border border-accent/40 bg-bg2/90 py-2 pl-2 pr-4 shadow-[0_10px_30px_-10px_var(--glow)] backdrop-blur-md transition hover:-translate-y-1 hover:border-accent"
          aria-label="Show discount offer"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-accent to-yellow-400 text-black">
            <Gift className="h-5 w-5 animate-wiggle" />
          </span>
          <span className="text-left leading-tight">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-muted">{alreadyApplied ? "Applied" : "Offer"}</span>
            <span className="block text-sm font-extrabold text-accent">{couponBadge(coupon)}</span>
          </span>
        </button>
      )}

      {open && (
        <>
          <Confetti key={burst} />
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4" role="presentation">
            <div className="animate-backdrop absolute inset-0 bg-black/70 backdrop-blur-md" onClick={close} />

            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="promo-title"
              tabIndex={-1}
              className="animate-popup relative w-full max-w-md outline-none [perspective:1000px]"
            >
              <div
                className="relative overflow-hidden rounded-[2rem] p-[2px] shadow-[0_40px_120px_-30px_var(--glow)]"
                style={{ background: "linear-gradient(120deg, var(--accent), #facc15, #ff73fa, var(--accent))", backgroundSize: "300% 100%", animation: "border-flow 6s linear infinite" }}
              >
                <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-bg2 px-6 pb-6 pt-8 text-center sm:px-8">
                  <div className="promo-rays pointer-events-none absolute left-1/2 top-[-160px] h-[420px] w-[420px] -translate-x-1/2" />
                  <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />

                  <button onClick={close} className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-muted transition hover:rotate-90 hover:text-fg" aria-label="Close offer">
                    <X className="h-4 w-4" />
                  </button>

                  {/* Gift */}
                  <div className="relative mx-auto h-24 w-24">
                    <div className="absolute inset-0 rounded-full bg-accent/40 blur-2xl animate-glow" />
                    <div className="animate-gift relative grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-accent via-emerald-400 to-yellow-300 text-black shadow-[0_20px_40px_-10px_var(--glow)]">
                      <Gift className="h-12 w-12" strokeWidth={1.8} />
                      <Sparkles className="absolute -right-3 -top-3 h-6 w-6 text-yellow-300 animate-pulse" />
                    </div>
                  </div>

                  <span className="chip relative mx-auto mt-6 border-accent/40 text-accent">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" /> {PROMO_POPUP.eyebrow}
                  </span>

                  <p className="relative mt-4 font-display text-6xl font-extrabold leading-none tracking-tight">
                    <span className="bg-gradient-to-r from-accent via-yellow-300 to-accent bg-clip-text text-transparent drop-shadow-[0_0_30px_var(--glow)]">
                      {coupon.percent ? `${coupon.percent}%` : formatINR(coupon.flat ?? 0)}
                    </span>
                    <span className="ml-2 text-3xl text-fg">OFF</span>
                  </p>
                  <h2 id="promo-title" className="relative mt-3 font-display text-xl font-extrabold">{PROMO_POPUP.title}</h2>
                  <p className="relative mx-auto mt-2 max-w-xs text-sm text-muted">{PROMO_POPUP.subtitle}</p>

                  {/* Coupon ticket */}
                  <div className="relative mt-6">
                    <span className="absolute -left-9 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-bg2 sm:-left-11" />
                    <span className="absolute -right-9 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-bg2 sm:-right-11" />
                    <button
                      onClick={onCopy}
                      className="shimmer group flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-accent/60 bg-accent/10 px-5 py-4 transition hover:bg-accent/15"
                      aria-label={`Copy discount code ${coupon.code}`}
                    >
                      <span className="text-left">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-muted">Your code</span>
                        <span className="block font-pixel text-2xl tracking-[0.18em] text-accent sm:text-3xl">{coupon.code}</span>
                      </span>
                      <span className="flex items-center gap-1.5 rounded-xl bg-accent px-3 py-2 text-xs font-extrabold uppercase text-black">
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Copied" : "Copy"}
                      </span>
                    </button>
                  </div>
                  <p className="relative mt-2 text-[11px] text-muted">
                    {coupon.label}
                    {coupon.minOrder ? ` · Min. order ${formatINR(coupon.minOrder)}` : ""}
                    {coupon.expires ? ` · Valid till ${new Date(coupon.expires).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}` : ""}
                  </p>

                  <button onClick={onApply} className="btn btn-primary shimmer relative mt-5 w-full py-4 text-sm">
                    <ShoppingBag className="h-5 w-5" /> {alreadyApplied ? "Code Applied — Shop Now" : "Apply & Shop Now"}
                  </button>
                  <button onClick={close} className="relative mt-3 text-xs font-semibold text-muted hover:text-fg">Maybe later</button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
