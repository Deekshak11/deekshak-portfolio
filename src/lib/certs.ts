/**
 * Credentials listed as support, not the main proof.
 * Primary signal remains shipped systems on the portfolio.
 */
export type Cert = {
  id: string;
  title: string;
  issuer: string;
  period?: string;
  /** Public verify URL (preferred primary link) */
  href?: string;
  /** Local PDF under /public/certs when available */
  pdf?: string;
  note?: string;
};

export const learningNote =
  "I do not stack courses for the sake of a longer resume. Structured learning helps with vocabulary and frameworks, but the market only cares what survives contact with real workflows, bad data, and users. That feedback comes from building, shipping, iterating, and putting work in front of people. Credentials below are useful baselines. The case studies and live demos are the proof.";

export const certifications: Cert[] = [
  {
    id: "anthropic-fluency-foundations",
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    period: "2026",
    href: "https://verify.skilljar.com/c/enrgvcoygm4p",
    pdf: "/certs/anthropic-ai-fluency-framework.pdf",
    note: "Verified credential",
  },
  {
    id: "anthropic-fluency-smb",
    title: "AI Fluency for Small Businesses",
    issuer: "Anthropic · PayPal",
    period: "2026",
    href: "https://verify.skilljar.com/c/kf56xbh994ns",
    pdf: "/certs/anthropic-ai-fluency-small-business.pdf",
    note: "Verified credential",
  },
  {
    id: "ms-marketing-ai-agents",
    title: "Develop marketing skills with AI agents",
    issuer: "Microsoft Learn",
    period: "2026",
    href: "https://learn.microsoft.com/api/achievements/share/en-us/DeekshakSS-0053/U7R9FMU3?sharingId=D5077114B982D8FA",
    note: "Verified achievement",
  },
];
