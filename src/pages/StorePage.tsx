import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X, PackageSearch } from "lucide-react";
import { ALL_PRODUCTS, CATEGORIES, type Category } from "@/config/products";
import { StoreCard } from "@/components/store/StoreCard";
import { Reveal } from "@/components/ui/Reveal";
import { PurchaseInstructions } from "@/sections/Contact";
import { cn } from "@/utils/cn";

type Sort = "featured" | "price-asc" | "price-desc" | "name";

export function StorePage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const cat = (params.get("cat") as Category | null) ?? "all";
  const [sort, setSort] = useState<Sort>("featured");

  useEffect(() => {
    document.title = "Store — ELITE SMP";
    return () => { document.title = "ELITE SMP — Official Minecraft Server & Store | play.elitesmp.fun"; };
  }, []);

  const setCat = (c: string) => {
    const next = new URLSearchParams(params);
    if (c === "all") next.delete("cat");
    else next.set("cat", c);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = ALL_PRODUCTS.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!q || p.name.toLowerCase().includes(q) || (p.rarity ?? "").toLowerCase().includes(q) || p.category.includes(q))
    );
    const val = (n: number | null) => (n === null ? Number.POSITIVE_INFINITY : n);
    if (sort === "price-asc") list = [...list].sort((a, b) => val(a.price) - val(b.price));
    if (sort === "price-desc") list = [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [query, cat, sort]);

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: ALL_PRODUCTS.length };
    CATEGORIES.forEach((c) => (m[c.id] = ALL_PRODUCTS.filter((p) => p.category === c.id).length));
    return m;
  }, []);

  return (
    <div className="pt-24 sm:pt-28">
      <section className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-bg2 p-6 md:p-12">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/20 blur-[100px]" />
          <div className="relative">
            <span className="chip text-accent">Official Store</span>
            <h1 className="mt-3 font-display text-4xl font-extrabold md:text-6xl">
              ELITE <span className="text-accent text-glow">STORE</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">Ranks, staff positions, mystery keys, and coins — all in one place. Every purchase supports the server.</p>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <section className="relative z-30 mt-6 lg:sticky lg:top-[72px]">
        <div className="container-x">
          <div className="glass-strong flex flex-col gap-3 rounded-2xl p-3 shadow-xl shadow-black/10 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search products</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value.slice(0, 60))}
                placeholder="Search ranks, keys, coins…"
                className="input pl-10 pr-9"
                type="search"
              />
              {query && (
                <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-fg" aria-label="Clear search">
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
            <div className="flex gap-1.5 overflow-x-auto pb-1 lg:pb-0 [scrollbar-width:none]">
              {[{ id: "all", short: "All" }, ...CATEGORIES].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCat(c.id)}
                  className={cn(
                    "shrink-0 rounded-xl border px-3.5 py-2 text-xs font-bold transition",
                    cat === c.id ? "border-accent bg-accent/15 text-accent" : "border-line text-muted hover:border-line2 hover:text-fg"
                  )}
                >
                  {c.short} <span className="opacity-60">{counts[c.id]}</span>
                </button>
              ))}
            </div>
            <label className="relative flex items-center gap-2">
              <SlidersHorizontal className="pointer-events-none absolute left-3 h-4 w-4 text-muted" />
              <span className="sr-only">Sort products</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input cursor-pointer py-2.5 pl-9 lg:w-48">
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name: A–Z</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section className="container-x py-10">
        <p className="mb-5 text-sm text-muted">
          Showing <span className="font-bold text-fg">{results.length}</span> product{results.length !== 1 && "s"}
          {cat !== "all" && <> in <span className="font-bold text-accent">{CATEGORIES.find((c) => c.id === cat)?.label}</span></>}
        </p>
        {results.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 60} className="h-full">
                <StoreCard product={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="glass flex flex-col items-center rounded-3xl py-20 text-center">
            <PackageSearch className="h-12 w-12 text-muted" />
            <p className="mt-4 font-display text-xl font-extrabold">No products found</p>
            <p className="mt-1 text-sm text-muted">Try a different search term or category.</p>
            <button onClick={() => { setQuery(""); setCat("all"); }} className="btn btn-ghost btn-sm mt-5">Reset filters</button>
          </div>
        )}
      </section>
      <PurchaseInstructions />
    </div>
  );
}
