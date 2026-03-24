"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,209,102,0.35),transparent_55%),radial-gradient(circle_at_bottom,rgba(42,157,80,0.20),transparent_55%),linear-gradient(to_bottom,rgba(255,122,24,0.10),transparent_40%)]" />
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2400&q=80"
            alt=""
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-surface/80" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-card px-3 py-1 text-xs font-semibold text-ink/80 shadow-sm dark:border-white/15"
          >
            <span className="h-2 w-2 rounded-full bg-brandGreen" />
            Mangalore • Dine-in • Takeaway
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            Coastal comfort.
            <span className="text-brandOrange"> Bold spices.</span>
            <br />
            Served warm at The Tamarind.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-4 max-w-prose text-base leading-7 text-muted md:text-lg"
          >
            Explore our famous dishes and browse the full menu with quick search
            and veg/non-veg filters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-2xl bg-brandOrange px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-ring"
            >
              View Menu
            </a>
            <a
              href="tel:7975433262"
              className="inline-flex items-center justify-center rounded-2xl border border-black/10 bg-card px-5 py-3 text-sm font-semibold text-ink shadow-sm transition hover:bg-black/5 focus:outline-none focus:ring-4 focus:ring-ring dark:border-white/15 dark:hover:bg-white/10"
            >
              Call 7975433262
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-8 grid max-w-md grid-cols-3 gap-3 text-center text-xs"
          >
            <div className="rounded-2xl border border-black/5 bg-card px-3 py-3 shadow-sm dark:border-white/10">
              <div className="font-display text-lg font-bold text-brandGreen">
                8+
              </div>
              <div className="text-muted">Categories</div>
            </div>
            <div className="rounded-2xl border border-black/5 bg-card px-3 py-3 shadow-sm dark:border-white/10">
              <div className="font-display text-lg font-bold text-brandOrange">
                20+
              </div>
              <div className="text-muted">Dishes</div>
            </div>
            <div className="rounded-2xl border border-black/5 bg-card px-3 py-3 shadow-sm dark:border-white/10">
              <div className="font-display text-lg font-bold text-brandYellow">
                Fast
              </div>
              <div className="text-muted">Filters</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_top,rgba(255,122,24,0.18),transparent_55%),radial-gradient(circle_at_bottom,rgba(255,209,102,0.18),transparent_55%)] blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-card shadow-sm dark:border-white/15">
            <div className="relative aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2000&q=80"
                alt="Plated dish at The Tamarind"
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="grid gap-1 px-5 py-4">
              <div className="font-display text-lg font-semibold tracking-tight">
                Today’s pick: Fish Fry
              </div>
              <div className="text-sm text-muted">
                Crisp coastal masala • Lemon finish • Best with meals
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

