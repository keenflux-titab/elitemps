import { useState } from "react";
import { BadgePercent, Check, Gift, Loader2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { couponBadge } from "@/lib/coupons";
import { formatINR } from "@/lib/helpers";
import { cn } from "@/utils/cn";

/** "Redeem a discount code" banner — shown at the top of the cart. */
export function RedeemBox({ className }: { className?: string }) {
  const { couponCode, couponResult, discount, applyCoupon, removeCoupon } = useCart();
  const { toast } = useToast();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setTimeout(() => {
      const res = applyCoupon(value);
      setBusy(false);
      if (res.ok) {
        setError("");
        setValue("");
        toast("Discount code applied 🎉", res.message);
      } else {
        setError(res.message);
      }
    }, 450);
  };

  const applied = couponCode && couponResult.coupon;

  return (
    <div className={cn("relative overflow-hidden rounded-3xl p-[1.5px]", className)} style={{ background: "linear-gradient(120deg, var(--accent), #facc15, #ff73fa, var(--accent))", backgroundSize: "300% 100%", animation: "border-flow 8s linear infinite" }}>
      <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-bg2 p-5 md:p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex items-center gap-3 md:w-72">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent to-yellow-400 text-black shadow-[0_0_24px_var(--glow)]">
              <Gift className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display text-lg font-extrabold leading-tight">Redeem a Discount Code</p>
              <p className="text-xs text-muted">Got a code? Apply it to save on your order.</p>
            </div>
          </div>

          {applied ? (
            <div className={cn("flex flex-1 flex-wrap items-center justify-between gap-3 rounded-2xl border p-3 pl-4", couponResult.valid ? "border-accent/50 bg-accent/10" : "border-amber-400/50 bg-amber-400/10")}>
              <div className="flex items-center gap-3">
                <span className={cn("grid h-8 w-8 place-items-center rounded-full", couponResult.valid ? "bg-accent text-black" : "bg-amber-400 text-black")}>
                  {couponResult.valid ? <Check className="h-4 w-4" /> : <BadgePercent className="h-4 w-4" />}
                </span>
                <div>
                  <p className="font-pixel text-sm tracking-wider">{couponCode} <span className="ml-1 rounded bg-card2 px-1.5 py-0.5 font-sans text-[10px] font-extrabold text-accent">{couponBadge(couponResult.coupon!)}</span></p>
                  <p className="text-xs text-muted">
                    {couponResult.valid ? <>You save <span className="font-bold text-accent">{formatINR(discount)}</span> on this order</> : couponResult.reason}
                  </p>
                </div>
              </div>
              <button onClick={removeCoupon} className="btn btn-ghost btn-sm" aria-label="Remove discount code"><X className="h-4 w-4" /> Remove</button>
            </div>
          ) : (
            <form onSubmit={submit} className="flex-1">
              <div className="flex gap-2">
                <label className="relative flex-1">
                  <span className="sr-only">Discount code</span>
                  <BadgePercent className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    value={value}
                    onChange={(e) => { setValue(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 24)); setError(""); }}
                    placeholder="ENTER CODE"
                    className={cn("input pl-10 font-pixel tracking-[0.2em]", error && "border-rose-500/60")}
                    autoComplete="off"
                    spellCheck={false}
                  />
                </label>
                <button type="submit" disabled={!value || busy} className="btn btn-primary px-6">
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Apply"}
                </button>
              </div>
              {error && <p className="mt-1.5 text-xs font-semibold text-rose-400">{error}</p>}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
