import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { links } from "@/lib/links";

/** Employer-hire scan order: proof first */
const linksNav = [
  { href: "#flagship", label: "Proof" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-4"
    >
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-5 sm:py-3">
        <a
          href="#top"
          className="group flex min-w-0 shrink items-center gap-2.5 sm:gap-3"
          onClick={() => setOpen(false)}
        >
          <img
            src="/logo-mark-128.png"
            srcSet="/logo-mark-64.png 1x, /logo-mark-128.png 2x, /logo-mark.png 3x"
            width={36}
            height={36}
            alt="Deekshak SS"
            className="h-9 w-9 shrink-0 rounded-xl object-cover shadow-glow ring-1 ring-white/12 transition group-hover:ring-white/25"
            decoding="async"
          />
          <span className="hidden truncate text-sm font-medium tracking-tight sm:block">
            Deekshak SS
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 md:flex">
          {linksNav.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition hover:bg-white/5 hover:text-foreground lg:px-3"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={links.businessOs}
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex min-h-9 items-center justify-center rounded-xl px-3 py-2 text-xs font-medium sm:min-h-10 sm:px-4 sm:text-sm"
          >
            <span className="sm:hidden">Demo</span>
            <span className="hidden sm:inline">Live demo</span>
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-white/5 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </nav>

      {open ? (
        <div className="glass mx-auto mt-2 max-h-[min(70vh,28rem)] max-w-6xl overflow-y-auto rounded-2xl p-2 md:hidden">
          <ul className="flex flex-col">
            {linksNav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 py-3 text-sm text-muted-foreground transition hover:bg-white/5 hover:text-foreground active:bg-white/10"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-1 border-t border-white/8 pt-2">
              <a
                href={links.businessOs}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="btn-primary flex min-h-11 items-center justify-center rounded-xl px-3 py-3 text-sm font-semibold"
              >
                Open Business OS
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </motion.header>
  );
}
