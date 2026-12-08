import type { ComponentType } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Home, ShoppingBag, ShoppingCart, Copy } from "lucide-react";
import { SERVER, SITE } from "@/config/site";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { DiscordIcon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";

const vibrate = () => {
  try { navigator.vibrate?.(12); } catch { /* ignore */ }
};

interface ItemProps {
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  active?: boolean;
  onClick?: () => void;
  /** External link (opens in a new tab) */
  href?: string;
  badge?: number | string;
}

function Item({ label, icon: I, active, onClick, href, badge }: ItemProps) {
  const cls = cn(
    "relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-bold uppercase tracking-wider transition-colors lg:text-[11px]",
    active ? "text-accent" : "text-muted hover:text-fg active:text-fg"
  );
  const inner = (
    <>
      {active && <span className="absolute top-0 h-0.5 w-8 rounded-full bg-accent shadow-[0_0_10px_var(--glow)]" />}
      <span className="relative">
        <I className="h-[22px] w-[22px]" strokeWidth={active ? 2.4 : 2} />
        {badge !== undefined && badge !== 0 && (
          <span className="absolute -right-2.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[9px] font-extrabold text-black">{badge}</span>
        )}
      </span>
      <span className="truncate">{label}</span>
    </>
  );
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={vibrate} className={cls}>
        {inner}
      </a>
    );
  return (
    <button onClick={() => { vibrate(); onClick?.(); }} className={cls} aria-current={active ? "page" : undefined}>
      {inner}
    </button>
  );
}

/** App-style bottom bar — shown on every screen size. */
export function BottomBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { count } = useCart();
  const { copy } = useToast();

  return (
    <>
      {/* spacer so the footer isn't hidden behind the bar */}
      <div className="h-[calc(4.5rem+env(safe-area-inset-bottom))]" aria-hidden="true" />
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[color-mix(in_srgb,var(--bg-2)_94%,transparent)] pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_-10px_rgba(0,0,0,.5)] backdrop-blur-xl"
        aria-label="Quick navigation"
      >
        <div className="mx-auto flex h-16 max-w-lg items-stretch px-1 lg:h-[4.25rem] lg:max-w-5xl">
          <Item label="Home" icon={Home} active={pathname === "/"} onClick={() => (pathname === "/" ? window.scrollTo({ top: 0, behavior: "smooth" }) : navigate("/"))} />
          <Item label="Store" icon={ShoppingBag} active={pathname.startsWith("/store") || pathname.startsWith("/product")} onClick={() => navigate("/store")} />

          {/* Center: raised Copy IP button */}
          <div className="relative flex flex-1 justify-center">
            <button
              onClick={() => { vibrate(); copy(SERVER.javaIp, "Server IP copied! Paste it in Minecraft"); }}
              className="absolute -top-5 flex flex-col items-center gap-1 lg:-top-6"
              aria-label={`Copy server IP ${SERVER.javaIp}`}
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent2 text-black shadow-[0_8px_24px_-6px_var(--glow)] ring-[5px] ring-bg transition hover:-translate-y-0.5 active:scale-90 lg:h-16 lg:w-16">
                <Copy className="h-6 w-6 lg:h-7 lg:w-7" strokeWidth={2.4} />
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-accent lg:text-[11px]">Copy IP</span>
            </button>
          </div>

          <Item label="Cart" icon={ShoppingCart} active={pathname === "/cart"} onClick={() => navigate("/cart")} badge={count} />
          <Item label="Discord" icon={DiscordIcon} href={SITE.discordInvite} />
        </div>
      </nav>
    </>
  );
}
