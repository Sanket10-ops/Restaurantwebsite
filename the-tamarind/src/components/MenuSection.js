"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { categories, menuItems } from "@/data/menu";
import { SmartImage } from "@/components/SmartImage";

function formatPrice(price) {
  if (typeof price !== "number") return price;
  return `₹${price}`;
}

function Chip({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "whitespace-nowrap rounded-full border px-3 py-2 text-sm font-semibold shadow-sm transition",
        active
          ? "border-brandOrange/40 bg-brandOrange text-white"
          : "border-black/10 bg-card text-ink hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function MenuCard({ item }) {
  const isVeg = item.type === "veg";
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="overflow-hidden rounded-[1.6rem] border border-black/10 bg-card shadow-sm dark:border-white/15"
    >
      <div className="relative aspect-[16/10]">
        <SmartImage
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
        />
        <div className="absolute left-3 top-3">
          <span
            className={[
              "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-semibold backdrop-blur",
              isVeg
                ? "border-brandGreen/30 bg-brandGreen/15 text-brandGreen"
                : "border-brandOrange/30 bg-brandOrange/15 text-brandOrange",
            ].join(" ")}
          >
            <span
              className={[
                "h-2 w-2 rounded-full",
                isVeg ? "bg-brandGreen" : "bg-brandOrange",
              ].join(" ")}
            />
            {isVeg ? "Veg" : "Non-Veg"}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight">
              {item.name}
            </h3>
            <p className="mt-1 text-sm leading-6 text-muted">
              {item.description}
            </p>
          </div>
          <div className="shrink-0 rounded-2xl bg-black/5 px-3 py-2 text-sm font-bold text-ink dark:bg-white/10">
            {formatPrice(item.price)}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function MenuSection() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all"); // all | veg | nonveg

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuItems.filter((i) => {
      const matchCategory = category === "All" ? true : i.category === category;
      const matchType = type === "all" ? true : i.type === type;
      const matchQuery = q
        ? `${i.name} ${i.description}`.toLowerCase().includes(q)
        : true;
      return matchCategory && matchType && matchQuery;
    });
  }, [category, query, type]);

  return (
    <section id="menu" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Menu
          </h2>
          <p className="mt-2 max-w-prose text-sm leading-6 text-muted md:text-base">
            Search quickly, filter by veg/non-veg, and browse by category.
          </p>
        </div>
        <div className="text-sm font-semibold text-ink/80">
          {filtered.length} item{filtered.length === 1 ? "" : "s"}
        </div>
      </div>

      <div className="mt-6 grid gap-4 rounded-[2rem] border border-black/10 bg-card p-4 shadow-sm md:grid-cols-[1fr_auto] md:items-center dark:border-white/15">
        <label className="grid gap-2">
          <span className="text-xs font-semibold text-muted">Search</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “biryani”, “fish”, “paneer”…"
            className="h-12 w-full rounded-2xl border border-black/10 bg-surface px-4 text-sm font-medium text-ink outline-none transition focus:ring-4 focus:ring-ring dark:border-white/15"
          />
        </label>

        <div className="grid grid-cols-3 gap-2">
          <Chip active={type === "all"} onClick={() => setType("all")}>
            All
          </Chip>
          <Chip active={type === "veg"} onClick={() => setType("veg")}>
            Veg
          </Chip>
          <Chip active={type === "nonveg"} onClick={() => setType("nonveg")}>
            Non-Veg
          </Chip>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <Chip active={category === "All"} onClick={() => setCategory("All")}>
            All
          </Chip>
          {categories.map((c) => (
            <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
              {c}
            </Chip>
          ))}
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        <motion.div
          layout
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[1.6rem] border border-dashed border-black/20 bg-card p-8 text-center text-sm text-muted dark:border-white/20">
          No items match your filters. Try clearing search or switching category.
        </div>
      ) : null}
    </section>
  );
}

