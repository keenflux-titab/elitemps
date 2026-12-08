import { Link, useNavigate } from "react-router-dom";
import { Copy, Mail } from "lucide-react";
import { NAV_LINKS, SERVER, SITE } from "@/config/site";
import { CATEGORIES } from "@/config/products";
import { useToast } from "@/context/ToastContext";
import { useSectionNav } from "@/lib/helpers";
import { Logo } from "@/components/ui/Logo";
import { DiscordIcon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function Footer() {
  const { copy } = useToast();
  const goSection = useSectionNav();
  const navigate = useNavigate();

  return (
    <footer className="relative mt-10 border-t border-line bg-bg2">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />
      <div className="container-x py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted">
              ELITE SMP is a growing Minecraft network for Java and Bedrock players — featuring Survival SMP, PvP and Lifesteal. Build your empire. Rule the world.
            </p>
            <div className="mt-5"><StatusBadge /></div>
          </div>

          <nav aria-label="Quick links">
            <p className="font-pixel text-xs tracking-widest text-accent">QUICK LINKS</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <button onClick={() => (l.type === "route" ? navigate(l.target) : goSection(l.target))} className="text-muted transition hover:text-accent">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Store categories">
            <p className="font-pixel text-xs tracking-widest text-accent">STORE</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/store" className="text-muted transition hover:text-accent">All Products</Link></li>
              {CATEGORIES.map((c) => (
                <li key={c.id}><Link to={`/store?cat=${c.id}`} className="text-muted transition hover:text-accent">{c.label}</Link></li>
              ))}
              <li><Link to="/cart" className="text-muted transition hover:text-accent">Shopping Cart</Link></li>
              <li><Link to="/order-lookup" className="text-muted transition hover:text-accent">Staff Order Lookup</Link></li>
            </ul>
          </nav>

          <div>
            <p className="font-pixel text-xs tracking-widest text-accent">CONNECT</p>
            <div className="mt-4 space-y-3">
              <button onClick={() => copy(SERVER.javaIp, "Server IP copied!")} className="glass flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition hover:border-accent/50">
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-muted">Server IP</span>
                  <span className="font-pixel text-sm text-accent">{SERVER.javaIp}</span>
                </span>
                <Copy className="h-4 w-4 text-muted" />
              </button>
              <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted hover:text-[#8b95ff]">
                <DiscordIcon className="h-4 w-4" /> {SITE.discordInvite.replace("https://", "")}
              </a>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 break-all text-sm text-muted hover:text-accent">
                <Mail className="h-4 w-4 shrink-0" /> {SITE.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-muted md:flex-row">
          <p>{SITE.copyright}</p>
          <p className="text-center">Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.</p>
        </div>
      </div>
    </footer>
  );
}
