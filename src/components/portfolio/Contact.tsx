import { motion } from "motion/react";
import { hasUrl, links } from "@/lib/links";

const channels = [
  {
    label: "Email",
    value: links.emailDisplay,
    href: links.email,
  },
  {
    label: "LinkedIn",
    value: links.linkedinDisplay,
    href: links.linkedin,
  },
  {
    label: "GitHub",
    value: links.githubDisplay,
    href: links.github,
  },
  {
    label: "Live demo",
    value: "app.deekshak.site",
    href: links.businessOs,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden py-14 sm:py-20 md:scroll-mt-28 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero opacity-90" />
      <div className="pointer-events-none absolute -top-20 left-1/2 h-[min(480px,70vw)] w-[min(720px,120vw)] -translate-x-1/2 rounded-full bg-neon/20 blur-[100px] animate-glow-pulse" />
      <div
        className="pointer-events-none absolute bottom-0 right-0 hidden h-[360px] w-[360px] rounded-full bg-neon-2/20 blur-[100px] animate-glow-pulse sm:block"
        style={{ animationDelay: "-2s" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:text-[11px] sm:tracking-[0.22em]"
            >
              <span className="h-1 w-1 rounded-full bg-neon" />
              Contact
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="mt-3 text-balance text-[clamp(1.65rem,5.5vw,3rem)] font-semibold leading-[1.1] tracking-tight sm:mt-4"
            >
              Hiring for AI{" "}
              <span className="font-display text-gradient italic font-normal">
                implementation
              </span>
              ?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-3 max-w-lg text-pretty text-[15px] text-muted-foreground sm:mt-4 sm:text-base md:text-lg"
            >
              Best fit is remote AI implementation, agent orchestration, or
              automation engineering. Roles where someone owns the loop from a
              fuzzy brief to a system that actually runs in production.
            </motion.p>

            <div className="mt-6 space-y-2.5 sm:mt-8 sm:space-y-3">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                  className="glass-strong flex min-h-14 items-center justify-between gap-3 rounded-2xl px-3.5 py-3 transition hover:bg-white/[0.06] active:bg-white/[0.08] sm:gap-4 sm:px-4 sm:py-3.5"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      {c.label}
                    </p>
                    <p className="mt-0.5 break-anywhere text-sm font-medium">
                      {c.value}
                    </p>
                  </div>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="shrink-0 text-muted-foreground"
                    aria-hidden
                  >
                    <path
                      d="M5 12h14M13 5l7 7-7 7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass-strong min-w-0 rounded-2xl p-5 shadow-card sm:rounded-3xl sm:p-6 md:p-8"
          >
            <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
              Start with the proof
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Available remote, India and international. Prefer teams that
              evaluate on demos and ownership, not keyword bingo.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:gap-3">
              <a
                href={links.email}
                className="btn-primary-lg inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                Email me
              </a>
              <a
                href={links.businessOs}
                target="_blank"
                rel="noreferrer"
                className="glass-strong inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
              >
                Open Business OS
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-foreground/90 transition hover:text-foreground"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>

        <footer className="relative mt-12 border-t border-white/8 pt-6 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:mt-16 sm:pt-8 md:mt-20">
          <div className="flex flex-col gap-8 sm:gap-6 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo-mark-128.png"
                  srcSet="/logo-mark-64.png 1x, /logo-mark-128.png 2x, /logo-mark.png 3x"
                  width={36}
                  height={36}
                  alt=""
                  className="h-9 w-9 shrink-0 rounded-xl object-cover shadow-glow ring-1 ring-white/12"
                  decoding="async"
                />
                <div>
                  <p className="text-sm font-medium">Deekshak SS</p>
                  <p className="text-xs text-muted-foreground">
                    AI implementation · Production systems
                  </p>
                </div>
              </div>
              <p className="mt-3 max-w-xs text-sm text-muted-foreground">
                Multi-agent and automation systems you can open and evaluate
                yourself.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm sm:gap-10">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Explore
                </p>
                <ul className="mt-3 space-y-2.5 text-muted-foreground">
                  <li>
                    <a
                      href="#flagship"
                      className="inline-flex min-h-8 items-center hover:text-foreground"
                    >
                      Proof
                    </a>
                  </li>
                  <li>
                    <a
                      href="#work"
                      className="inline-flex min-h-8 items-center hover:text-foreground"
                    >
                      Work
                    </a>
                  </li>
                  <li>
                    <a
                      href="#about"
                      className="inline-flex min-h-8 items-center hover:text-foreground"
                    >
                      About
                    </a>
                  </li>
                  <li>
                    <a
                      href="#certs"
                      className="inline-flex min-h-8 items-center hover:text-foreground"
                    >
                      Credentials
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      className="inline-flex min-h-8 items-center hover:text-foreground"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Connect
                </p>
                <ul className="mt-3 space-y-2.5 text-muted-foreground">
                  <li>
                    <a
                      href={links.businessOs}
                      className="inline-flex min-h-8 items-center hover:text-foreground"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live demo
                    </a>
                  </li>
                  <li>
                    <a
                      href={links.linkedin}
                      className="inline-flex min-h-8 items-center hover:text-foreground"
                      target="_blank"
                      rel="noreferrer"
                    >
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <p className="mt-8 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Deekshak SS. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
}
