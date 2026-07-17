import { motion } from "motion/react";
import { SectionHeader, SectionShell } from "./Section";

const bullets = [
  "Production systems over demos that die in a notebook",
  "Orchestration + approval gates, not unbounded agents",
  "Map every build to a number the business already tracks",
  "Tool-agnostic — pick what closes the loop",
];

const meta = [
  { label: "Target", value: "AI implementation" },
  { label: "Mode", value: "Remote" },
  { label: "Proof", value: "Live products" },
];

export function About() {
  return (
    <SectionShell id="about">
      <SectionHeader
        eyebrow="About"
        title={
          <>
            Why I build{" "}
            <span className="font-display text-gradient italic font-normal">
              implementation
            </span>
            , not slides
          </>
        }
      />

      <div className="mt-8 grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-[1fr_1.15fr] md:mt-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="glass-strong min-w-0 rounded-2xl p-5 shadow-card sm:rounded-3xl sm:p-6 md:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-neon to-neon-2 text-sm font-semibold text-primary-foreground shadow-glow">
              DS
            </span>
            <div className="min-w-0">
              <p className="text-base font-semibold tracking-tight sm:text-lg">
                Deekshak SS
              </p>
              <p className="text-sm text-muted-foreground">
                AI implementation · Orchestration
              </p>
            </div>
          </div>
          <ul className="mt-5 space-y-2 sm:mt-6 sm:space-y-2.5">
            {bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 rounded-xl bg-white/5 px-3 py-2.5 text-sm leading-snug"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-1 gap-2 pt-2 min-[380px]:grid-cols-3 min-[380px]:gap-2 sm:gap-3">
            {meta.map((m) => (
              <div
                key={m.label}
                className="glass flex items-center justify-between gap-2 rounded-2xl p-3 min-[380px]:flex-col min-[380px]:justify-center min-[380px]:text-center sm:p-4"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:tracking-[0.16em]">
                  {m.label}
                </p>
                <p className="text-sm font-semibold leading-snug text-foreground">
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          <p>
            I focus on roles where the brief is unclear and someone has to own
            the full loop: diagnose the real problem, wire models and tools,
            add human approval where it matters, and ship something ops can
            run.
          </p>
          <p>
            My flagship, Business OS, is the proof — strategist RAG, plan lock,
            specialist agents, live at app.deekshak.site. Supporting work covers
            meeting show-rate automation, lead pipelines, and reliable workflow
            foundations.
          </p>
          <p>
            Stack is a means, not a brand: agents, RAG, n8n-class automation,
            Modal, Vercel — whatever gets a production system online. If you
            need someone who demos before they claim, we should talk.
          </p>
        </motion.div>
      </div>
    </SectionShell>
  );
}
