import { motion } from "motion/react";
import { useState } from "react";
import { SectionHeader, SectionShell } from "./Section";
import { flagship } from "@/lib/projects";
import { hasUrl } from "@/lib/links";
import { ProjectLightbox } from "./ProjectLightbox";
import { DemoVideoModal } from "./DemoVideoModal";

/** Curated RAG corpora behind Business OS (strategist + copy specialist). */
const knowledgeVaults = [
  {
    id: "hormozi",
    label: "Strategist knowledge",
    title: "Hormozi growth systems vault",
    blurb:
      "The Business Strategist retrieves from a structured Hormozi corpus: offers, leads, money models, and growth playbooks. Not a thin prompt. A real knowledge base the plan is supposed to cite.",
    stats: [
      { k: "3", v: "core books" },
      { k: "12", v: "implementation playbooks" },
      { k: "Dozens", v: "lead, sales, retention systems" },
    ],
    footer:
      "Domains: grand-slam offers, lead machines, sales and retention systems, profit models.",
  },
  {
    id: "copyos",
    label: "Copy specialist knowledge",
    title: "Copy OS persuasion vault",
    blurb:
      "When a plan routes to Copywriting, the specialist is grounded in a high-density copy vault. Frameworks, templates, checklists, and real swipe examples, not freeform model prose.",
    stats: [
      { k: "14", v: "in-depth vault docs" },
      { k: "112", v: "named frameworks" },
      { k: "32", v: "structures and templates" },
      { k: "58", v: "checklists and QA" },
      { k: "600+", v: "swipe and example files" },
      { k: "40+", v: "authors and sources" },
    ],
    footer:
      "Sources span classic and modern persuasion (Hopkins, Schwartz, Cialdini, Ogilvy, Kennedy, Brunson, Hormozi, and more).",
  },
];

export function Featured() {
  const p = flagship;
  const [open, setOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const hasDemo = hasUrl(p.demoVideoUrl);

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
            {": "}
            Business OS
          </>
        }
        description="Watch the walkthrough, open the live app, or expand a product screenshot. Multi-agent system with dense RAG vaults, not a naked chat wrapper."
      />

      {hasDemo ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="glass-strong relative mt-8 overflow-hidden rounded-2xl shadow-card sm:mt-10 sm:rounded-3xl md:mt-12"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-tight">
                Product walkthrough
              </p>
              <p className="text-[11px] text-muted-foreground sm:text-xs">
                ~2 min · strategist → plan lock → specialists → outputs
              </p>
            </div>
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="btn-primary inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5.14v13.72L19 12 8 5.14z" />
              </svg>
              Expand video
            </button>
          </div>
          <div className="bg-black">
            <video
              src={p.demoVideoUrl}
              controls
              playsInline
              preload="metadata"
              poster={p.image}
              className="aspect-video w-full max-h-[min(70vh,560px)] object-contain"
            >
              Your browser does not support the video tag.{" "}
              <a href={p.demoVideoUrl}>Download the demo</a>.
            </video>
          </div>
        </motion.div>
      ) : null}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65 }}
        className="glass-strong relative mt-5 overflow-hidden rounded-2xl shadow-card sm:mt-6 sm:rounded-3xl md:mt-8"
      >
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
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
              Click to enlarge snapshot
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
                  Build
                </dt>
                <dd className="mt-1 text-muted-foreground">{p.build}</dd>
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
                  Open live
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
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
              ) : null}
              {hasDemo ? (
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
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
                </button>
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
            </div>
          </div>
        </div>
      </motion.div>

      {/* Behind the scenes: RAG data quality */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.55 }}
        className="mt-8 sm:mt-10 md:mt-12"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          Behind the scenes
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
          High-density knowledge, not empty RAG
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Most demos bolt a model onto a thin prompt. Business OS is built so
          the strategist and copy specialist pull from curated corpora with real
          depth: frameworks, playbooks, templates, and checklists you can
          measure. That is what makes plan lock and specialist drafts feel like
          implementation work instead of generic AI chat.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2 sm:mt-8 sm:gap-5">
          {knowledgeVaults.map((v, i) => (
            <motion.article
              key={v.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.12) }}
              className="glass-strong flex h-full min-w-0 flex-col rounded-2xl p-5 shadow-card sm:p-6"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neon">
                {v.label}
              </p>
              <h4 className="mt-2 text-lg font-semibold tracking-tight">
                {v.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {v.blurb}
              </p>
              <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {v.stats.map((s) => (
                  <li
                    key={`${v.id}-${s.v}`}
                    className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5"
                  >
                    <p className="font-mono text-base font-semibold tabular-nums text-foreground sm:text-lg">
                      {s.k}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                      {s.v}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                {v.footer}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.div>

      <ProjectLightbox
        open={open}
        src={p.image ?? ""}
        alt={p.imageAlt ?? ""}
        title={p.name}
        liveUrl={p.liveUrl}
        onClose={() => setOpen(false)}
      />
      {hasDemo ? (
        <DemoVideoModal
          open={videoOpen}
          src={p.demoVideoUrl!}
          title="Business OS walkthrough"
          liveUrl={p.liveUrl}
          onClose={() => setVideoOpen(false)}
        />
      ) : null}
    </SectionShell>
  );
}
