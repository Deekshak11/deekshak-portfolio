import { motion } from "motion/react";
import { hasUrl, links } from "@/lib/links";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24"
    >
      <div className="absolute inset-0 bg-hero" />
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[min(600px,80vw)] w-[min(900px,140vw)] -translate-x-1/2 rounded-full bg-neon/20 blur-[100px] animate-glow-pulse sm:blur-[120px]" />
      <div
        className="pointer-events-none absolute top-40 -right-20 hidden h-[400px] w-[400px] rounded-full bg-neon-2/20 blur-[120px] animate-glow-pulse sm:block"
        style={{ animationDelay: "-1.5s" }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex max-w-full items-center gap-2 rounded-full glass px-3 py-1.5 text-[11px] font-medium text-muted-foreground sm:text-xs"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-3 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-3" />
              </span>
              <span className="min-w-0 leading-snug">
                Open to remote AI implementation roles
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-5 text-balance text-[clamp(2.15rem,7.5vw,4.5rem)] font-semibold leading-[1.05] tracking-tight sm:mt-6"
            >
              <span className="font-display text-gradient italic font-normal">
                Deekshak SS
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 max-w-xl text-balance text-base font-semibold leading-snug text-foreground sm:mt-5 sm:text-lg md:text-xl"
            >
              I build AI systems teams can actually run. Multi-agent workflows,
              RAG, voice agents, and production automation for messy ops
              problems.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:mt-4 sm:text-base"
            >
              Fewer notebook demos. More approval gates and things you can
              click. Start with{" "}
              <a
                href={links.businessOs}
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline decoration-neon/40 underline-offset-4 hover:decoration-neon"
              >
                Business OS
              </a>
              , the flagship. I also build{" "}
              <a
                href="#hvac-voice-agent"
                className="text-foreground underline decoration-neon/40 underline-offset-4 hover:decoration-neon"
              >
                AI voice agents
              </a>{" "}
              that turn a missed call into a booked job. Proof:{" "}
              <a
                href={links.demos.voiceAgentDaytime}
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline decoration-neon/40 underline-offset-4 hover:decoration-neon"
              >
                daytime
              </a>
              {" · "}
              <a
                href={links.demos.voiceAgentAfterHours}
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline decoration-neon/40 underline-offset-4 hover:decoration-neon"
              >
                after hours
              </a>
              .
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
            >
              <a
                href="#flagship"
                className="btn-primary-lg group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold sm:w-auto"
              >
                View proof
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                >
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href={links.businessOs}
                target="_blank"
                rel="noreferrer"
                className="glass-strong inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-white/10 sm:w-auto"
              >
                Live demo
              </a>
              {hasUrl(links.demos.businessOsYoutube) ? (
                <a
                  href={links.demos.businessOsYoutube}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary-lg inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold sm:w-auto"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M8 5.14v13.72L19 12 8 5.14z" />
                  </svg>
                  Watch demo
                </a>
              ) : null}
              <a
                href="#contact"
                className="glass-strong inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-white/10 sm:w-auto"
              >
                Contact
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-2 sm:mt-10"
            >
              {["Multi-agent", "RAG", "Voice agents", "Production", "Automation"].map((t) => (
                <span
                  key={t}
                  className="glass rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground sm:px-3 sm:text-[11px] sm:tracking-[0.14em]"
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="relative mx-auto aspect-square w-full max-w-[min(100%,20rem)] sm:max-w-sm lg:max-w-none"
          >
            <div className="absolute inset-0 rounded-full border border-white/10 [mask-image:linear-gradient(black,transparent)]" />
            <div className="absolute inset-[8%] rounded-full border border-neon/20 sm:inset-6" />
            <div className="absolute inset-[16%] rounded-full border border-neon-2/20 sm:inset-12" />
            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon shadow-glow animate-orbit" />
            <div
              className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-2 shadow-glow animate-orbit"
              style={{ animationDelay: "-9s", animationDirection: "reverse" }}
            />
            <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-neon/40 to-neon-2/40 opacity-70 blur-2xl animate-glow-pulse sm:inset-8 sm:blur-3xl" />
            <div className="absolute inset-[12%] overflow-hidden rounded-full ring-1 ring-white/20 shadow-glow-lg animate-float sm:inset-8">
              <img
                src="/deekshak.jpg"
                alt="Deekshak SS"
                className="h-full w-full object-cover"
                width={400}
                height={400}
                decoding="async"
              />
            </div>

            <span className="glass-strong absolute left-0 top-[12%] rounded-lg px-2 py-1.5 text-[10px] font-medium shadow-card animate-float sm:-left-2 sm:top-16 sm:rounded-xl sm:px-3 sm:py-2 sm:text-xs">
              Production AI
            </span>
            <span
              className="glass-strong absolute right-0 bottom-[18%] rounded-lg px-2 py-1.5 text-[10px] font-medium shadow-card animate-float sm:-right-2 sm:bottom-24 sm:rounded-xl sm:px-3 sm:py-2 sm:text-xs"
              style={{ animationDelay: "-1.2s" }}
            >
              Orchestration
            </span>
            <span
              className="glass-strong absolute bottom-2 left-[8%] rounded-lg px-2 py-1.5 text-[10px] font-medium shadow-card animate-float sm:bottom-4 sm:left-10 sm:rounded-xl sm:px-3 sm:py-2 sm:text-xs"
              style={{ animationDelay: "-2s" }}
            >
              Multi-agent
            </span>
            <span
              className="glass-strong absolute right-[4%] top-[8%] hidden rounded-xl px-3 py-2 text-xs font-medium shadow-card animate-float sm:block"
              style={{ animationDelay: "-0.6s" }}
            >
              RAG systems
            </span>
          </motion.div>
        </div>

        <motion.a
          href="#flagship"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 flex min-h-11 items-center justify-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground sm:mt-14 sm:text-xs sm:tracking-[0.22em]"
        >
          Scroll to proof
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M12 5v14M5 12l7 7 7-7"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.a>
      </div>
    </section>
  );
}
