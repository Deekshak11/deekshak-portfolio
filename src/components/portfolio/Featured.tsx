import { motion } from "motion/react";
import { useState } from "react";
import { SectionHeader, SectionShell } from "./Section";
import { flagship } from "@/lib/projects";
import { hasUrl } from "@/lib/links";
import { ProjectLightbox } from "./ProjectLightbox";

export function Featured() {
  const p = flagship;
  const [open, setOpen] = useState(false);

  return (
    <SectionShell id="flagship">
      <SectionHeader
        eyebrow="Proof · Flagship"
        title={
          <>
            See it{" "}
            <span className="font-display text-gradient italic font-normal">
              live
            </span>
            {" — "}
            Business OS
          </>
        }
        description="Open the live app, or enlarge the product snapshot. Original multi-agent system — built and deployed end-to-end."
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65 }}
        className="glass-strong relative mt-8 overflow-hidden rounded-2xl shadow-card sm:mt-10 sm:rounded-3xl md:mt-12"
      >
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          {/* Product snapshot — clickable */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative aspect-[16/11] w-full overflow-hidden border-b border-white/8 bg-black/50 text-left lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r"
            aria-label="View Business OS snapshot"
          >
            <img
              src={p.image}
              alt={p.imageAlt}
              className="h-full w-full object-cover object-left-top"
              loading="eager"
              decoding="async"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent lg:bg-gradient-to-r" />
            <span className="absolute bottom-4 left-4 rounded-full glass px-3 py-1.5 text-xs font-medium">
              Click snapshot to enlarge · or use Live below
            </span>
            <span className="absolute right-4 top-4 rounded-full border border-neon-3/40 bg-neon-3/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-neon-3">
              Live product
            </span>
          </button>

          <div className="flex min-w-0 flex-col justify-center p-5 sm:p-7 md:p-8">
            <p className="inline-flex max-w-full items-center gap-2 rounded-full glass px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              <span className="h-1 w-1 shrink-0 rounded-full bg-neon" />
              Multi-agent · Production · 2026
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
              {p.outcomeLine}
            </h3>
            <dl className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-neon">
                  Problem
                </dt>
                <dd className="mt-1 text-muted-foreground">{p.problem}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-neon">
                  Result
                </dt>
                <dd className="mt-1 text-foreground/90">{p.result}</dd>
              </div>
            </dl>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.tools.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/8 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-foreground/85"
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              {hasUrl(p.liveUrl) ? (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary-lg inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold sm:w-auto"
                >
                  Open live demo
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M5 12h14M13 5l7 7-7 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="glass-strong inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition hover:bg-white/10 sm:w-auto"
              >
                View snapshot
              </button>
              {hasUrl(p.githubUrl) ? (
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-strong inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition hover:bg-white/10 sm:w-auto"
                >
                  GitHub
                </a>
              ) : null}
              <a
                href="#work"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-foreground/90 hover:text-foreground sm:w-auto"
              >
                More work ↓
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <ProjectLightbox
        open={open}
        src={p.image}
        alt={p.imageAlt}
        title={p.name}
        liveUrl={p.liveUrl}
        onClose={() => setOpen(false)}
      />
    </SectionShell>
  );
}
