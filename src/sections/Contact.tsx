import { Mail, LifeBuoy, Handshake, Copy, Ticket, ShieldCheck } from "lucide-react";
import { SITE } from "@/config/site";
import { useToast } from "@/context/ToastContext";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { DiscordIcon } from "@/components/ui/Icon";

export function PurchaseInstructions() {
  return (
    <section className="relative py-12">
      <div className="container-x">
        <Reveal>
          <div className="glass relative flex flex-col items-start gap-6 overflow-hidden rounded-3xl p-7 md:flex-row md:items-center md:p-10">
            <div className="pointer-events-none absolute -left-10 top-0 h-full w-1/3 bg-accent/10 blur-3xl" />
            <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent shadow-[0_0_30px_-6px_var(--glow)]">
              <Ticket className="h-8 w-8" />
            </div>
            <div className="relative flex-1">
              <p className="font-pixel text-xs tracking-widest text-accent">PURCHASE INSTRUCTIONS</p>
              <h3 className="mt-1 font-display text-2xl font-extrabold md:text-3xl">Want to buy something?</h3>
              <p className="mt-2 text-muted">Create a ticket on our official Discord server. Our team will guide you through payment and deliver your items in-game.</p>
            </div>
            <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-discord relative px-7 py-4">
              <DiscordIcon className="h-5 w-5" /> Create Ticket to Buy
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  const { copy } = useToast();
  const cards = [
    {
      icon: Mail,
      title: "Official Email",
      desc: "For general questions, payments and account issues.",
      content: (
        <a href={`mailto:${SITE.email}`} className="break-all font-semibold text-accent hover:underline">{SITE.email}</a>
      ),
      actions: (
        <>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("ELITE SMP — Support Request")}`} className="btn btn-primary btn-sm"><Mail className="h-4 w-4" /> Contact Us</a>
          <button onClick={() => copy(SITE.email, "Email copied!")} className="btn btn-ghost btn-sm"><Copy className="h-4 w-4" /> Copy</button>
        </>
      ),
    },
    {
      icon: LifeBuoy,
      title: "Discord Support",
      desc: "Fastest response. Open a ticket for store, bans, bugs or booster claims.",
      content: <p className="text-sm font-semibold">Support tickets · Store purchases · Appeals</p>,
      actions: (
        <a href={SITE.discordInvite} target="_blank" rel="noopener noreferrer" className="btn btn-discord btn-sm"><DiscordIcon className="h-4 w-4" /> Discord Support</a>
      ),
    },
    {
      icon: Handshake,
      title: "Business & Partnerships",
      desc: "Sponsorships, collaborations, content creators and partnership enquiries.",
      content: <p className="text-sm font-semibold">Creators · Sponsors · Server partners</p>,
      actions: (
        <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Business / Partnership Enquiry — ELITE SMP")}`} className="btn btn-ghost btn-sm"><Handshake className="h-4 w-4" /> Enquire</a>
      ),
    },
  ];

  return (
    <section id="contact" className="relative py-16 md:py-32">
      <div className="container-x">
        <SectionHeader eyebrow="Support" title="CONTACT" accent="ELITE SMP" description="Need help or want to work with us? Reach out through any official channel below." />
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 90} className="h-full">
              <div className="glass flex h-full flex-col rounded-3xl p-6 transition hover:-translate-y-1 hover:border-accent/40">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent">
                  <c.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-extrabold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted">{c.desc}</p>
                <div className="mt-4 flex-1">{c.content}</div>
                <div className="mt-5 flex flex-wrap gap-2">{c.actions}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted">
          <ShieldCheck className="h-4 w-4 text-accent" /> Staff will never ask for your password. Only trust the official email and Discord listed here.
        </Reveal>
      </div>
    </section>
  );
}
