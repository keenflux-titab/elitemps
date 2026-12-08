import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

export function LoadingScreen() {
  const [hide, setHide] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setHide(true), 900);
    const t2 = setTimeout(() => setGone(true), 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  if (gone) return null;
  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg transition-opacity duration-500"
      style={{ opacity: hide ? 0 : 1, pointerEvents: hide ? "none" : "auto" }}
      aria-hidden="true"
    >
      <div className="relative">
        <div className="absolute inset-0 -m-10 rounded-full bg-accent/20 blur-3xl animate-glow" />
        <LogoMark className="relative h-20 w-20 animate-float" />
      </div>
      <p className="mt-6 font-display text-xl font-extrabold tracking-[0.3em]">
        ELITE<span className="text-accent">SMP</span>
      </p>
      <div className="mt-5 h-1 w-48 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-accent shadow-[0_0_12px_var(--glow)]" style={{ animation: "loader-bar .9s ease-out forwards" }} />
      </div>
      <p className="mt-3 font-pixel text-[10px] tracking-widest text-muted">LOADING WORLD…</p>
    </div>
  );
}
