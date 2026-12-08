import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { cn } from "@/utils/cn";

export function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: ReactNode;
  align?: "center" | "left";
  children?: ReactNode;
}) {
  return (
    <Reveal className={cn("mb-9 md:mb-16", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl")}>
      <span className={cn("chip text-accent", align === "center" && "mx-auto")}>
        <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--glow)]" />
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
        {title} {accent && <span className="text-accent text-glow">{accent}</span>}
      </h2>
      {description && <p className="mt-4 text-base text-muted md:text-lg">{description}</p>}
      {children}
    </Reveal>
  );
}
