import { motion } from "motion/react";
import { SectionHeader, SectionShell } from "./Section";

const reasons = [
  {
    title: "I ship systems, not prompts.",
    body: "Live products and workflows with gates, retries, and demos. That is the bar for implementation roles.",
  },
  {
    title: "I close the loop.",
    body: "Diagnose, prototype, harden, measure. Silent failures are bugs, not model quirks.",
  },
  {
    title: "I speak ops and product.",
    body: "Every build maps to a metric teams already track: show rate, missed-call recovery, lead quality, time to artifact.",
  },
];

export function WhyMe() {
  return (
    <SectionShell id="why">
      <SectionHeader
        eyebrow="Why hire me"
        title={
          <>
            For teams that need an owner, not{" "}
            <span className="font-display text-gradient italic font-normal">
              another chatbot
            </span>
          </>
        }
        description="What you get on an AI implementation team: ownership of outcomes, not a tool list."
        align="center"
      />

      <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:gap-4 md:mt-14 md:grid-cols-3">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="glass-strong flex h-full min-w-0 flex-col rounded-2xl p-5 text-center shadow-card sm:p-6 md:p-7"
          >
            <span className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-neon to-neon-2 font-mono text-xs text-primary-foreground shadow-glow">
              0{i + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight">
              {r.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {r.body}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
