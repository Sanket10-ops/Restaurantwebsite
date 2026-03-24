export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-black/5 bg-card dark:border-white/10"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="grid gap-3">
          <div className="inline-flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brandOrange font-display text-lg font-bold text-white">
              T
            </span>
            <div>
              <div className="font-display text-lg font-semibold tracking-tight">
                The Tamarind
              </div>
              <div className="text-sm text-muted">Mangalore</div>
            </div>
          </div>
          <p className="text-sm leading-6 text-muted">
            Warm hospitality and bold coastal flavors — biriyanis, seafood,
            meals, and more.
          </p>
        </div>

        <div className="grid gap-2 text-sm">
          <div className="font-display text-base font-semibold">Contact</div>
          <a
            href="tel:7975433262"
            className="w-fit rounded-xl px-2 py-1 font-semibold text-ink/90 transition hover:bg-black/5 dark:hover:bg-white/10"
          >
            7975433262
          </a>
          <div className="text-muted">Mangalore, Karnataka</div>
          <div className="text-muted">Open daily • 12:00 PM – 10:30 PM</div>
        </div>

        <div className="grid gap-2 text-sm">
          <div className="font-display text-base font-semibold">Quick links</div>
          <a
            href="#famous"
            className="w-fit rounded-xl px-2 py-1 font-semibold text-ink/90 transition hover:bg-black/5 dark:hover:bg-white/10"
          >
            Famous items
          </a>
          <a
            href="#menu"
            className="w-fit rounded-xl px-2 py-1 font-semibold text-ink/90 transition hover:bg-black/5 dark:hover:bg-white/10"
          >
            Menu
          </a>
          <a
            href="#home"
            className="w-fit rounded-xl px-2 py-1 font-semibold text-ink/90 transition hover:bg-black/5 dark:hover:bg-white/10"
          >
            Back to top
          </a>
        </div>
      </div>

      <div className="border-t border-black/5 dark:border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>© {new Date().getFullYear()} The Tamarind. All rights reserved.</div>
          <div>
            Built with Next.js • TailwindCSS • Framer Motion
          </div>
        </div>
      </div>
    </footer>
  );
}

