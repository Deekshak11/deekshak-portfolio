import { motion } from "motion/react";
import { SectionHeader, SectionShell } from "./Section";
import { certifications, learningNote } from "@/lib/certs";

export function Certifications() {
  return (
    <SectionShell id="certs">
      <SectionHeader
        eyebrow="Credentials"
        title={
          <>
            Learning by{" "}
            <span className="font-display text-gradient italic font-normal">
              shipping
            </span>
            , not collecting badges
          </>
        }
        description="A short stack of verified courses. Secondary to live systems and case studies above."
      />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-6 max-w-3xl text-pretty text-sm leading-relaxed text-muted-foreground sm:mt-8 sm:text-base"
      >
        {learningNote}
      </motion.p>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {certifications.map((c, i) => {
          const link = c.href ?? c.pdf;
          const cta = c.href
            ? "Verify credential →"
            : c.pdf
              ? "View certificate →"
              : null;
          const inner = (
            <>
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-neon/30 to-neon-2/30 font-mono text-[10px] font-medium text-neon">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {c.period ? (
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {c.period}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 text-base font-semibold leading-snug tracking-tight sm:text-[17px]">
                {c.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{c.issuer}</p>
              {c.note ? (
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-neon/90">
                  {c.note}
                </p>
              ) : null}
              {cta ? (
                <span className="mt-auto pt-4 text-xs font-medium text-foreground/80 transition group-hover:text-foreground">
                  {cta}
                </span>
              ) : null}
            </>
          );

          const className =
            "glass-strong group flex h-full min-w-0 flex-col rounded-2xl p-4 shadow-card transition hover:bg-white/[0.04] sm:p-5";

          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-24px" }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.18) }}
              className="h-full min-w-0"
            >
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className={`${className} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/50`}
                >
                  {inner}
                </a>
              ) : (
                <article className={className}>{inner}</article>
              )}
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
}
