"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "#home", label: "Home" },
  { href: "#famous", label: "Famous" },
  { href: "#menu", label: "Menu" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const navLinks = useMemo(
    () =>
      links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className="rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-black/5 hover:text-ink dark:hover:bg-white/10"
        >
          {l.label}
        </a>
      )),
    [],
  );

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-surface/80 backdrop-blur dark:border-white/10">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full px-2 py-1.5 transition hover:bg-black/5 dark:hover:bg-white/10"
          aria-label="The Tamarind home"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brandOrange text-white shadow-sm">
            T
          </span>
          <div className="leading-tight">
            <div className="font-display text-sm font-semibold tracking-tight">
              The Tamarind
            </div>
            <div className="text-xs text-muted">Mangalore</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">{navLinks}</nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="tel:7975433262"
            className="rounded-full bg-brandGreen px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
          >
            Call
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-black/10 bg-card p-2 text-ink shadow-sm transition hover:bg-black/5 md:hidden dark:border-white/15 dark:hover:bg-white/10"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="grid gap-1">
            <span className="h-0.5 w-5 rounded bg-ink" />
            <span className="h-0.5 w-5 rounded bg-ink" />
            <span className="h-0.5 w-5 rounded bg-ink" />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden"
          >
            <motion.div
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="border-t border-black/5 bg-card px-4 py-4 dark:border-white/10"
            >
              <div className="flex flex-col gap-1">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-sm font-semibold text-ink transition hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href="tel:7975433262"
                  className="mt-2 rounded-xl bg-brandGreen px-3 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
                >
                  Call 7975433262
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

