import { motion } from "motion/react";
import { SectionHeader, SectionShell } from "./Section";

const groups = [
  {
    label: "Agentic build",
    tools: ["Grok Build", "Hermes", "OpenAI Codex", "Antigravity", "Multi-agent"],
  },
  {
    label: "AI systems",
    tools: ["RAG", "Voice agents", "LLM APIs", "Eval loops", "Human-in-the-loop"],
  },
  {
    label: "Automation",
    tools: ["n8n", "Google Calendar", "Webhooks", "CRM", "Make", "Zapier"],
  },
  {
    label: "Deploy",
    tools: ["Modal", "Vercel", "Docker", "FastAPI"],
  },
  {
    label: "Product surface",
    tools: ["React", "TypeScript", "REST", "MCP"],
  },
];

export function Tools() {
  return (
    <SectionShell id="skills">
      <SectionHeader
        eyebrow="Stack"
        title={
          <>
            Skills backed by{" "}
            <span className="font-display text-gradient italic font-normal">
              the work above
            </span>
          </>
        }
        description="No skill bars. These show up in the case studies, not as a laundry list of every tool I ever touched."
      />

      <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 md:mt-14">
        {groups.map((g, i) => (
          <motion.div
            key={g.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.2) }}
            className="glass-strong flex h-full min-w-0 flex-col rounded-2xl p-4 shadow-card transition hover:bg-white/[0.04] sm:p-6"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-neon/30 to-neon-2/30 font-mono text-xs text-neon">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="min-w-0 text-base font-semibold tracking-tight sm:text-lg">
                {g.label}
              </h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
              {g.tools.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/8 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-foreground/85"
                >
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
