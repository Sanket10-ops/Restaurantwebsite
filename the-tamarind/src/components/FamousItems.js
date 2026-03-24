"use client";

import { motion } from "framer-motion";
import { SmartImage } from "@/components/SmartImage";

const famous = [
  {
    name: "Chicken Dum Biryani",
    description: "Aromatic basmati, slow-cooked spice layers.",
    image:
      "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=1800&q=80",
    type: "nonveg",
  },
  {
    name: "Prawn Ghee Roast",
    description: "Rich, fiery, and deeply coastal.",
    image:
      "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=1800&q=80",
    type: "nonveg",
  },
  {
    name: "Fish Fry (Coastal Masala)",
    description: "Crisp outside, juicy inside, lemon finish.",
    image:
      "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=1800&q=80",
    type: "nonveg",
  },
  {
    name: "Paneer Butter Masala",
    description: "Creamy tomato gravy, comfort in a bowl.",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1800&q=80",
    type: "veg",
  },
  {
    name: "Chicken 65",
    description: "Spicy, crisp bites with curry leaves.",
    image:
      "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=1800&q=80",
    type: "nonveg",
  },
  {
    name: "Gobi Manchurian",
    description: "Crispy florets, tangy Indo-Chinese sauce.",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1800&q=80",
    type: "veg",
  },
];

function TypeBadge({ type }) {
  const isVeg = type === "veg";
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-semibold",
        isVeg
          ? "border-brandGreen/30 bg-brandGreen/10 text-brandGreen"
          : "border-brandOrange/30 bg-brandOrange/10 text-brandOrange",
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
  );
}

export function FamousItems() {
  return (
    <section id="famous" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Famous items
          </h2>
          <p className="mt-2 max-w-prose text-sm leading-6 text-muted md:text-base">
            Crowd favorites that capture coastal warmth — perfect for first
            timers and regulars.
          </p>
        </div>
        <a
          href="#menu"
          className="inline-flex w-fit items-center justify-center rounded-2xl border border-black/10 bg-card px-4 py-2 text-sm font-semibold text-ink shadow-sm transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
        >
          Browse full menu
        </a>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {famous.map((item, idx) => (
          <motion.article
            key={item.name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            whileHover={{ y: -3 }}
            className="group overflow-hidden rounded-[1.6rem] border border-black/10 bg-card shadow-sm transition dark:border-white/15"
          >
            <div className="relative aspect-[4/3]">
              <SmartImage
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute left-3 top-3">
                <TypeBadge type={item.type} />
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold tracking-tight">
                {item.name}
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted">
                {item.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

