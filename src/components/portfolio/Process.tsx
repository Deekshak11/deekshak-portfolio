import { motion } from "motion/react";
import { SectionHeader, SectionShell } from "./Section";

const steps = [
  {
    n: "01",
    label: "Problem",
    hint: "Find what's actually broken, not only what was asked for.",
  },
  {
    n: "02",
    label: "Prototype",
    hint: "Cheapest path that could work under production conditions.",
  },
  {
    n: "03",
    label: "Harden",
    hint: "Approval gates, retries, observability. Silent failures are bugs.",
  },
  {
    n: "04",
    label: "Ship + measure",
    hint: "Deploy, demo, and map it to a number the business already tracks.",
  },
];

export function Process() {
  return (
    <SectionShell id="process">
      <SectionHeader
        eyebrow="How I work"
        title={
          <>
            Short loop until the{" "}
            <span className="font-display text-gradient italic font-normal">
              number moves
            </span>
          </>
        }
        description="How I approach AI implementation on a team. Not a consulting sales funnel."
      />

      <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 md:mt-14">
        {steps.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.2) }}
            className="glass-strong group min-w-0 rounded-2xl p-4 shadow-card transition hover:bg-white/[0.04] sm:p-6"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-neon to-neon-2 font-mono text-xs font-medium text-primary-foreground shadow-glow">
                {s.n}
              </span>
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                {s.label}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4">
              {s.hint}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
