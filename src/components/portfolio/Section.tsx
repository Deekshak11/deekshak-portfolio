import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Friend-site section header: glass pill eyebrow + display title + muted desc */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5 }}
        className="inline-flex max-w-full items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:text-[11px] sm:tracking-[0.22em]"
      >
        <span className="h-1 w-1 shrink-0 rounded-full bg-neon" />
        <span className="min-w-0">{eyebrow}</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mt-3 text-balance text-[clamp(1.65rem,5.5vw,3rem)] font-semibold leading-[1.1] tracking-tight sm:mt-4"
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className={`mt-3 text-pretty text-[15px] leading-relaxed text-muted-foreground sm:mt-4 sm:text-base md:text-lg ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}

/** Shared section shell - consistent max-width + padding */
export function SectionShell({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 py-14 sm:py-20 md:scroll-mt-28 md:py-28 ${className}`}
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}
