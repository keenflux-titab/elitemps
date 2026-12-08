import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Moon, ShoppingCart, Sun, X, Copy, Gift } from "lucide-react";
import { PROMO_POPUP } from "@/config/coupons";
import { couponBadge, findCoupon } from "@/lib/coupons";
import { openPromo } from "@/lib/events";
import { NAV_LINKS, SERVER, SITE } from "@/config/site";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import { useToast } from "@/context/ToastContext";
import { useSectionNav } from "@/lib/helpers";
import { Logo } from "@/components/ui/Logo";
import { DiscordIcon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/utils/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { count } = useCart();
  const { theme, toggle } = useTheme();
  const { copy } = useToast();
  const goSection = useSectionNav();
  const navigate = useNavigate();
  const location = useLocation();
  const promoCoupon = findCoupon(PROMO_POPUP.couponCode);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy for section highlighting on the home page
  useEffect(() => {
    if (location.pathname !== "/") return;
    const ids = NAV_LINKS.filter((l) => l.type === "section").map((l) => l.target);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    const t = setTimeout(() => ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); }), 300);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (l: (typeof NAV_LINKS)[number]) => {
    setOpen(false);
    if (l.type === "route") navigate(l.target);
    else goSection(l.target);
  };

  const isActive = (l: (typeof NAV_LINKS)[number]) =>
    l.type === "route" ? location.pathname.startsWith(l.target) : location.pathname === "/" && active === l.target;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-3 md:py-4"
        )}
      >
        <div className="container-x">
          <nav
            className={cn(
              "flex items-center justify-between gap-3 rounded-2xl px-3 py-2 transition-all duration-500 md:px-4",
              scrolled ? "border border-line bg-[color-mix(in_srgb,var(--bg)_96%,transparent)] shadow-xl shadow-black/30 backdrop-blur-xl" : "border border-transparent"
            )}
            aria-label="Main navigation"
          >
            <Link to="/" onClick={() => location.pathname === "/" && window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="ELITE SMP home">
              <Logo />
            </Link>

            <ul className="hidden items-center gap-0.5 xl:flex">
              {NAV_LINKS.filter((l) => l.desktop !== false).map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => go(l)}
                    className={cn(
                      "relative rounded-lg px-2.5 py-2 text-[12.5px] font-semibold transition-colors",
                      isActive(l) ? "text-accent" : "text-muted hover:text-fg"
                    )}
                  >
                    {l.label}
                    {isActive(l) && (
                      <span className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-accent shadow-[0_0_10px_var(--glow)]" />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-1.5 md:gap-2">
              <button
                onClick={toggle}
                className="grid h-10 w-10 place-items-center rounded-xl border border-line text-muted transition hover:border-accent hover:text-accent"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              >
                {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
              </button>
              <Link
                to="/cart"
                className="relative hidden h-10 w-10 place-items-center rounded-xl border border-line text-muted transition hover:border-accent hover:text-accent lg:grid"
                aria-label={`Shopping cart, ${count} items`}
              >
                <ShoppingCart className="h-[18px] w-[18px]" />
                {count > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[10px] font-extrabold text-black shadow-[0_0_12px_var(--glow)]">
                    {count}
                  </span>
                )}
              </Link>
              <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-discord btn-sm hidden sm:inline-flex">
                <DiscordIcon className="h-4 w-4" /> <span className="2xl:inline xl:hidden">Discord</span>
              </a>
              <button
                onClick={() => setOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-xl border border-line xl:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn("fixed inset-0 z-[60] xl:hidden", open ? "pointer-events-auto" : "pointer-events-none")}
        aria-hidden={!open}
      >
        <div
          className={cn("absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300", open ? "opacity-100" : "opacity-0")}
          onClick={() => setOpen(false)}
        />
        <aside
          className={cn(
            "absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-bg2 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)]",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between border-b border-line p-4">
            <Logo />
            <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-xl border border-line" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="px-4 pt-4">
            <StatusBadge />
          </div>
          <ul className="flex-1 overflow-y-auto p-4">
            {NAV_LINKS.map((l, i) => (
              <li key={l.label} style={{ transitionDelay: open ? `${i * 30}ms` : "0ms" }} className={cn("transition-all duration-500", open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0")}>
                <button
                  onClick={() => go(l)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left font-semibold transition",
                    isActive(l) ? "bg-accent/10 text-accent" : "hover:bg-card2"
                  )}
                >
                  {l.label}
                  <span className="text-muted">›</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="space-y-2 border-t border-line p-4">
            {PROMO_POPUP.enabled && promoCoupon && (
              <button onClick={() => { setOpen(false); openPromo(); }} className="btn w-full border border-accent/40 bg-accent/10 text-accent">
                <Gift className="h-4 w-4" /> {couponBadge(promoCoupon)} — View Offer
              </button>
            )}
            <button onClick={() => copy(SERVER.javaIp, "Server IP copied!")} className="btn btn-ghost w-full">
              <Copy className="h-4 w-4" /> {SERVER.javaIp}
            </button>
            <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-discord w-full">
              <DiscordIcon className="h-4 w-4" /> Join Discord
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
