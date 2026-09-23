import { motion } from "motion/react";
import { useState } from "react";
import { SectionHeader, SectionShell } from "./Section";
import {
  explainedGrid,
  featuredGrid,
  type CaseStudy,
} from "@/lib/projects";
import { hasUrl } from "@/lib/links";
import { ProjectLightbox } from "./ProjectLightbox";
import { DemoVideoModal } from "./DemoVideoModal";

/**
 * Two proof modes:
 * - Snapshot cards (PNG + optional live)
 * - Explained cards (shadow/retired systems - architecture, hosting, why no UI)
 */
export function Timeline() {
  const [active, setActive] = useState<CaseStudy | null>(null);
  const [videoProject, setVideoProject] = useState<CaseStudy | null>(null);

  return (
    <SectionShell id="work">
      <SectionHeader
        eyebrow="Selected work"
        title={
          <>
            Proof you can{" "}
            <span className="font-display text-gradient italic font-normal">
              open
            </span>
            {" · "}
            systems you can{" "}
            <span className="font-display text-gradient italic font-normal">
              understand
            </span>
          </>
        }
        description="If it has a UI or canvas, you get a snapshot, and a live link when one exists. Voice agents are the other proof: the business math and the live call, both on YouTube. If it only ran in the background, I explain how it worked. No fake product screens."
      />

      <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-2 md:mt-12">
        {featuredGrid.map((p, i) => (
          <SnapshotCard
            key={p.id}
            p={p}
            index={i}
            onSnapshot={() => setActive(p)}
            onWatchDemo={
              hasUrl(p.demoVideoUrl) ? () => setVideoProject(p) : undefined
            }
          />
        ))}
      </div>

      {explainedGrid.length > 0 ? (
        <>
          <div className="mt-14 sm:mt-16">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Shadow and supporting systems
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
              Built to run without a homepage
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Plenty of agentic and ops work never gets a pretty product page.
              It fires on events, writes logs, and messages people in tools they
              already use. These cards document that work as it actually ran.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 lg:grid-cols-1">
            {explainedGrid.map((p, i) => (
              <ExplainedCard key={p.id} p={p} index={i} />
            ))}
          </div>
        </>
      ) : null}

      <ProjectLightbox
        open={Boolean(active?.image)}
        src={active?.image ?? ""}
        alt={active?.imageAlt ?? ""}
        title={active?.name ?? ""}
        liveUrl={active?.liveUrl}
        onClose={() => setActive(null)}
      />
      {videoProject && hasUrl(videoProject.demoVideoUrl) ? (
        <DemoVideoModal
          open
          src={videoProject.demoVideoUrl}
          title={`${videoProject.name} walkthrough`}
          liveUrl={videoProject.liveUrl}
          onClose={() => setVideoProject(null)}
        />
      ) : null}
    </SectionShell>
  );
}

function SnapshotCard({
  p,
  index,
  onSnapshot,
  onWatchDemo,
}: {
  p: CaseStudy;
  index: number;
  onSnapshot: () => void;
  onWatchDemo?: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-24px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2) }}
      id={p.id}
      className="glass-strong group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl shadow-card transition hover:bg-white/[0.03]"
    >
      <button
        type="button"
        onClick={onSnapshot}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/8 bg-black/40 text-left"
        aria-label={`View snapshot of ${p.name}`}
      >
        <img
          src={p.image}
          alt={p.imageAlt}
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
          loading={index < 2 ? "eager" : "lazy"}
          decoding="async"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-full glass px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground">
          Click to enlarge
        </span>
        {p.featured ? (
          <span className="absolute right-3 top-3 rounded-full border border-neon/40 bg-neon/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-neon">
            Featured
          </span>
        ) : null}
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full glass px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {p.tag}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {p.period}
          </span>
        </div>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight sm:text-xl">
          {p.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {p.outcomeLine}
        </p>
        {p.outcomes?.length ? (
          <div className="mt-3 space-y-3">
            {p.outcomes.map((group) => (
              <div key={group.label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-neon">
                  {group.label}
                </p>
                <ul className="mt-1.5 space-y-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-snug text-foreground/85 sm:text-[13px]"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neon" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : p.bullets?.length ? (
          <ul className="mt-3 space-y-1.5">
            {p.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2 text-xs leading-snug text-foreground/85 sm:text-[13px]"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neon" />
                {b}
              </li>
            ))}
          </ul>
        ) : null}
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.tools.slice(0, 5).map((t) => (
            <li
              key={t}
              className="rounded-full border border-white/8 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-foreground/80"
            >
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-col gap-2 sm:mt-5 sm:flex-row sm:flex-wrap">
          {hasUrl(p.liveUrl) ? (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex min-h-10 items-center justify-center rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              Open live
            </a>
          ) : null}
          {onWatchDemo ? (
            <button
              type="button"
              onClick={onWatchDemo}
              className="btn-primary inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5.14v13.72L19 12 8 5.14z" />
              </svg>
              Watch demo
            </button>
          ) : null}
          {p.watchLinks?.map((w) => (
            <a
              key={w.href}
              href={w.href}
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M8 5.14v13.72L19 12 8 5.14z" />
              </svg>
              {w.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onSnapshot}
            className="glass-strong inline-flex min-h-10 items-center justify-center rounded-xl px-3.5 py-2 text-xs font-semibold transition hover:bg-white/10"
          >
            View snapshot
          </button>
          {hasUrl(p.githubUrl) ? (
            <a
              href={p.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-strong inline-flex min-h-10 items-center justify-center rounded-xl px-3.5 py-2 text-xs font-semibold transition hover:bg-white/10"
            >
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

function ExplainedCard({ p, index }: { p: CaseStudy; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-24px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.16) }}
      className="glass-strong min-w-0 overflow-hidden rounded-2xl p-5 shadow-card sm:p-6 md:p-7"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full glass px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          {p.tag}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {p.period}
        </span>
        {p.sourceLabel ? (
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
            {p.sourceLabel}
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
        {p.name}
      </h3>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        {p.outcomeLine}
      </p>

      <div className="mt-5 grid gap-4 sm:mt-6 md:grid-cols-2">
        <ExplainBlock label="Problem" body={p.problem} />
        <ExplainBlock label="How it works" body={p.howItWorks ?? p.build} />
        <ExplainBlock
          label="How it connects"
          body={p.connectedTo ?? p.build}
        />
        <ExplainBlock label="Where it ran" body={p.hosting ?? "Not published."} />
      </div>

      {p.whyNoScreenshot ? (
        <div className="mt-4 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 sm:mt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neon">
            Why no product screenshot
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {p.whyNoScreenshot}
          </p>
        </div>
      ) : null}

      {p.bullets?.length ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.bullets.map((b) => (
            <li
              key={b}
              className="rounded-full border border-white/8 bg-white/5 px-2.5 py-1 text-[11px] text-foreground/85"
            >
              {b}
            </li>
          ))}
        </ul>
      ) : null}

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {p.tools.map((t) => (
          <li
            key={t}
            className="rounded-full border border-white/8 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-foreground/80"
          >
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-2">
        {hasUrl(p.liveUrl) ? (
          <a
            href={p.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex min-h-10 items-center justify-center rounded-xl px-3.5 py-2 text-xs font-semibold"
          >
            Open live
          </a>
        ) : null}
        {hasUrl(p.githubUrl) ? (
          <a
            href={p.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex min-h-10 items-center justify-center rounded-xl px-3.5 py-2 text-xs font-semibold"
          >
            GitHub
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}

function ExplainBlock({ label, body }: { label: string; body: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-3 sm:px-4 sm:py-3.5">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neon">
        {label}
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {body}
      </p>
    </div>
  );
}
