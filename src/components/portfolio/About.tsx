import { motion } from "motion/react";
import { links } from "@/lib/links";
import { SectionHeader, SectionShell } from "./Section";

const bullets = [
  "Production systems over demos that die in a notebook",
  "Orchestration and approval gates, not unbounded agents",
  "Every build maps to a number the business already tracks",
  "Tool-agnostic. Pick whatever closes the loop.",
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
            <img
              src="/logo-mark-128.png"
              srcSet="/logo-mark-64.png 1x, /logo-mark-128.png 2x, /logo-mark.png 3x"
              width={40}
              height={40}
              alt=""
              className="h-10 w-10 shrink-0 rounded-xl object-cover shadow-glow ring-1 ring-white/12"
              decoding="async"
            />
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
            I look for roles where the brief is fuzzy and someone has to own
            the full loop. Find the real problem, wire models and tools, add
            human approval where it matters, and ship something ops can run.
          </p>
          <p>
            Business OS is the flagship proof: strategist RAG on a dense Hormozi
            vault, copy specialist on a full Copy OS corpus, plan lock, live at
            app.deekshak.site.
          </p>
          <p>
            I also build AI voice agents, and the proof is a business number
            plus the system that produces it. On a $1M HVAC shop, after-hours
            voicemail keeps about 6% of ~60 calls a month. The agent in the
            film offers a $189 tonight page or the first morning truck, and
            that capture math is about $90k a year. The daytime film is lunch
            and overflow: voicemail keeps about 17 jobs (~$8k); the same agent
            keeps about 130 (~$60k). Under the call she says she is the
            after-hours AI, an n8n webhook checks the calendar, and the tech
            gets the job while the caller is still on the line.{" "}
            <a
              href={links.demos.voiceAgentDaytime}
              target="_blank"
              rel="noreferrer"
              className="text-foreground underline decoration-neon/40 underline-offset-4 hover:decoration-neon"
            >
              Daytime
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
            . Around that sits meeting show-rate work, lead pipelines, and the
            reliability layer those agents need.
          </p>
          <p>
            Stack is a means, not a brand. Agents, RAG, n8n-class automation,
            Modal, Vercel, whatever gets a production system online. If you
            evaluate on demos more than buzzwords, we should talk.
          </p>
          <p>
            I keep formal courses light on purpose. Structure is useful, but the
            reality check of what works comes from building, shipping, iterating,
            and taking market feedback. Credentials are listed under{" "}
            <a
              href="#certs"
              className="text-foreground underline decoration-neon/40 underline-offset-4 hover:decoration-neon"
            >
              Credentials
            </a>
            . The portfolio above is still the main proof.
          </p>
        </motion.div>
      </div>
    </SectionShell>
  );
}
