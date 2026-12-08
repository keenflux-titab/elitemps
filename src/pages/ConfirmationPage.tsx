import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Copy, Ticket, ShieldCheck, Package, ClipboardCheck, MessageSquare, Check, Printer } from "lucide-react";
import { SITE } from "@/config/site";
import { useToast } from "@/context/ToastContext";
import { formatINR } from "@/lib/helpers";
import { buildOrderMessage, decodeOrder, describeItem, describeProduct, formatOrderDate, type StoredOrder } from "@/lib/order";
import { DiscordIcon } from "@/components/ui/Icon";
import { Particles } from "@/components/ui/Graphics";
import { LogoMark } from "@/components/ui/Logo";

/** Tiny Discord-markdown renderer for the preview (**bold** and `code`). */
function DiscordText({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <div key={i} className="min-h-[1.25em] whitespace-pre-wrap break-words">
          {line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, j) =>
            part.startsWith("**") && part.endsWith("**") ? (
              <strong key={j} className="font-bold text-white">{part.slice(2, -2)}</strong>
            ) : part.startsWith("`") && part.endsWith("`") ? (
              <code key={j} className="rounded bg-[#1e1f22] px-1 py-0.5 font-mono text-[0.85em] text-[#dbdee1]">{part.slice(1, -1)}</code>
            ) : (
              <span key={j}>{part}</span>
            )
          )}
        </div>
      ))}
    </>
  );
}

export function ConfirmationPage() {
  const { id = "" } = useParams();
  const { copy } = useToast();
  const [copied, setCopied] = useState(false);

  const order = useMemo<StoredOrder | null>(() => {
    try {
      return JSON.parse(localStorage.getItem(`elite-order-${id}`) || sessionStorage.getItem(`elite-order-${id}`) || "null");
    } catch {
      return null;
    }
  }, [id]);

  const message = order ? buildOrderMessage(order) : "";

  const copyMessage = () => {
    copy(message, "Order copied! Paste it in your Discord ticket");
    setCopied(true);
    setTimeout(() => setCopied(false), 4000);
  };

  const copyAndOpen = () => {
    copyMessage();
    window.open(SITE.discordInvite, "_blank", "noopener,noreferrer");
  };

  const steps = [
    { icon: Copy, title: "Copy your order", desc: "Tap “Copy Order” — the full message is copied." },
    { icon: DiscordIcon, title: "Join our Discord", desc: "Open the official ELITE SMP Discord server." },
    { icon: Ticket, title: "Open a ticket & paste", desc: "Create a purchase ticket and paste your order." },
    { icon: Package, title: "Pay & receive", desc: "Staff share payment details and deliver in-game." },
  ];

  if (!order)
    return (
      <div className="container-x flex min-h-[75vh] max-w-xl flex-col items-center justify-center pt-28 text-center">
        <MessageSquare className="h-12 w-12 text-muted" />
        <h1 className="mt-4 font-display text-2xl font-extrabold">Order not found on this device</h1>
        <p className="mt-2 text-sm text-muted">
          Orders are saved only in the browser they were created in. If you already sent your order in a Discord ticket, you're all set!
        </p>
        <div className="mt-6 flex gap-3">
          <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-discord btn-sm"><DiscordIcon className="h-4 w-4" /> Open Discord</a>
          <Link to="/store" className="btn btn-ghost btn-sm">Back to Store</Link>
        </div>
      </div>
    );

  const decoded = decodeOrder(order.id);
  const checkPart = order.id.split("-").pop();
  const totalQty = order.items.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="relative overflow-hidden pt-28">
      <Particles count={18} />
      <div className="container-x relative max-w-5xl">
        {/* Header */}
        <div className="text-center">
          <div className="relative mx-auto grid h-20 w-20 place-items-center">
            <div className="absolute inset-0 rounded-full bg-accent/30 blur-2xl animate-glow" />
            <CheckCircle2 className="relative h-16 w-16 text-accent" />
          </div>
          <h1 className="mt-5 font-display text-3xl font-extrabold md:text-4xl">
            Your Order is <span className="text-accent">Ready!</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Copy your order and send it in a ticket on our Discord. Staff will read it, share payment details and deliver your items.
            <span className="mt-1 block font-semibold text-fg">No payment has been taken on this website.</span>
          </p>
        </div>

        {/* Order ID ticket */}
        <div className="mx-auto mt-10 max-w-2xl">
          <div className="relative overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/15 via-bg2 to-bg2 shadow-[0_30px_80px_-40px_var(--glow)]">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
            {/* ticket notches */}
            <span className="absolute -left-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-bg" />
            <span className="absolute -right-4 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-bg" />
            <div className="relative flex flex-col items-center gap-4 p-6 text-center sm:p-8">
              <div className="flex items-center gap-2">
                <LogoMark className="h-7 w-7" />
                <span className="font-pixel text-[11px] tracking-[0.3em] text-muted">YOUR ORDER CODE</span>
              </div>
              <div className="flex flex-wrap items-start justify-center gap-2 font-pixel text-lg sm:text-2xl" aria-label={`Order code ${order.id}`}>
                <span className="rounded-xl bg-accent px-3 py-1.5 text-black shadow-[0_0_24px_var(--glow)]">ELITE</span>
                {decoded?.lines.map((l, i) => (
                  <span key={i} className="flex flex-col items-center gap-1">
                    <span className="rounded-xl border border-line2 bg-card2 px-3 py-1.5">
                      {l.sku}<span className="text-muted">x</span>{l.qty}
                    </span>
                    <span className="max-w-[120px] truncate font-sans text-[10px] font-semibold text-muted">{describeProduct(l.product, l.sku).name}</span>
                  </span>
                ))}
                {decoded?.coupon && (
                  <span className="flex flex-col items-center gap-1">
                    <span className="rounded-xl border border-yellow-400/50 bg-yellow-400/10 px-3 py-1.5 text-yellow-400">%{decoded.coupon}</span>
                    <span className="font-sans text-[10px] font-semibold text-muted">discount</span>
                  </span>
                )}
                <span className="flex flex-col items-center gap-1">
                  <span className="rounded-xl border border-accent/40 px-3 py-1.5 text-accent">{checkPart}</span>
                  <span className="font-sans text-[10px] font-semibold text-muted">check</span>
                </span>
              </div>
              <p className="max-w-md text-xs text-muted">This code shows exactly what's in your order — staff can read it instantly. Send it with your ticket.</p>
              <p className="text-xs text-muted">
                {formatOrderDate(order.createdAt)} · {totalQty} item{totalQty !== 1 && "s"} · <span className="font-bold text-accent">{formatINR(order.total)}</span>
              </p>
              <button onClick={() => copy(order.id, "Order code copied!")} className="btn btn-ghost btn-sm"><Copy className="h-4 w-4" /> Copy Order Code</button>
            </div>
            <div className="relative border-t border-dashed border-line2" />
            <div className="relative grid gap-2 p-4 sm:grid-cols-2 sm:p-5">
              <button onClick={copyAndOpen} className="btn btn-primary shimmer py-4">
                {copied ? <Check className="h-4 w-4" /> : <ClipboardCheck className="h-4 w-4" />} Copy Order & Open Discord
              </button>
              <button onClick={copyMessage} className="btn btn-ghost py-4">
                {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />} {copied ? "Copied!" : "Copy Order Only"}
              </button>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-2 md:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="glass rounded-2xl p-4">
              <div className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-md bg-accent/15 font-pixel text-[11px] text-accent">{i + 1}</span>
                <s.icon className="h-4 w-4 text-accent" />
              </div>
              <p className="mt-2 text-sm font-bold">{s.title}</p>
              <p className="mt-1 text-xs text-muted">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Receipt */}
          <div className="glass-strong rounded-3xl p-6 md:p-7">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold">Order Details</h2>
              <button onClick={() => window.print()} className="btn btn-ghost btn-sm hidden sm:inline-flex"><Printer className="h-4 w-4" /> Print</button>
            </div>
            <div className="mt-5 grid gap-2 text-sm sm:grid-cols-3">
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-muted">Minecraft IGN</p><p className="truncate font-bold">{order.username}</p></div>
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-muted">Discord</p><p className="truncate font-bold">{order.discord}</p></div>
              <div className="rounded-xl border border-line p-3"><p className="text-xs text-muted">Edition</p><p className="font-bold">{order.edition}</p></div>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-line">
              <div className="grid grid-cols-[1fr_auto_auto] gap-3 bg-card2 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-muted">
                <span>Item</span><span>Qty</span><span className="w-16 text-right">Amount</span>
              </div>
              {order.items.map((it) => {
                const d = describeItem(it);
                return (
                  <div key={it.id} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-t border-line px-4 py-3 text-sm">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{d.name}</p>
                      <p className="text-[11px] text-muted">{d.category} · {formatINR(it.price)} each</p>
                    </div>
                    <span className="font-bold">×{it.qty}</span>
                    <span className="w-16 text-right font-bold">{formatINR(it.price * it.qty)}</span>
                  </div>
                );
              })}
              {order.coupon && order.discount ? (
                <div className="flex items-center justify-between border-t border-line px-4 py-3 text-sm font-semibold text-yellow-400">
                  <span>🏷️ Discount code {order.coupon}</span>
                  <span>−{formatINR(order.discount)}</span>
                </div>
              ) : null}
              <div className="flex items-center justify-between border-t border-line2 bg-accent/10 px-4 py-3">
                <span className="font-bold">Total to pay{order.discount ? <span className="ml-2 text-xs font-semibold text-muted line-through">{formatINR(order.subtotal ?? order.total + order.discount)}</span> : null}</span>
                <span className="font-display text-2xl font-extrabold text-accent">{formatINR(order.total)}</span>
              </div>
            </div>
            {order.note && <p className="mt-4 rounded-xl border border-line bg-card p-3 text-sm"><span className="font-bold">Note:</span> {order.note}</p>}
          </div>

          {/* Discord preview */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold">What staff will see</h2>
              <span className="chip border-[#5865f2]/40 text-[#8b95ff]"><DiscordIcon className="h-3.5 w-3.5" /> Preview</span>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#313338] text-[13.5px] leading-relaxed text-[#dbdee1] shadow-2xl">
              <div className="flex items-center gap-2 border-b border-black/30 bg-[#2b2d31] px-4 py-2.5 text-sm font-semibold text-[#f2f3f5]">
                <span className="text-[#80848e]">#</span> ticket-{order.username.toLowerCase().replace(/[^a-z0-9_]/g, "")}
              </div>
              <div className="flex gap-3 p-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent font-bold text-black">
                  {order.discord.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-1">
                    <span className="font-semibold text-white">{order.discord}</span>
                    <span className="ml-2 text-[11px] text-[#949ba4]">Today at {new Date(order.createdAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</span>
                  </p>
                  <DiscordText text={message} />
                </div>
              </div>
            </div>
            <button onClick={copyMessage} className="btn btn-discord mt-4 w-full py-4">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Copied — now paste it in your ticket" : "Copy This Message"}
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center text-sm text-muted">
          <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> Only pay using the details given by official staff inside your ticket.</p>
          <p>Need help? Email <a href={`mailto:${SITE.email}`} className="font-semibold text-accent hover:underline">{SITE.email}</a></p>
          <Link to="/store" className="btn btn-ghost btn-sm mt-2">Back to Store</Link>
        </div>
      </div>
    </div>
  );
}
