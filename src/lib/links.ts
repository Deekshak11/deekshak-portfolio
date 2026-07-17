/**
 * Canonical hire links — site, GitHub, LinkedIn, demos.
 * GitHub: Deekshak11 (public portfolio repos, 2026).
 */

export const links = {
  site: "https://deekshak.site",
  email: "mailto:deekshakdk11@gmail.com",
  emailDisplay: "deekshakdk11@gmail.com",
  linkedin: "https://www.linkedin.com/in/deekshak-dk/",
  linkedinDisplay: "linkedin.com/in/deekshak-dk",

  github: "https://github.com/Deekshak11",
  githubDisplay: "github.com/Deekshak11",

  businessOs: "https://app.deekshak.site",

  demos: {
    businessOs: "" as string,
    showRate: "" as string,
    leadGen: "" as string,
  },

  repos: {
    businessOs: "https://github.com/Deekshak11/business-os",
    portfolio: "https://github.com/Deekshak11/deekshak-portfolio",
    n8nAutomations: "https://github.com/Deekshak11/n8n-automations",
    showRate: "https://github.com/Deekshak11/show-rate-guardian",
    leadGen: "https://github.com/Deekshak11/autonomous-lead-gen",
    automationFoundations: "https://github.com/Deekshak11/n8n-automations",
  },

  /** Free community n8n templates (importable) */
  n8nTemplates: {
    bdr: "https://n8n.io/workflows/6983",
    emailRag: "https://n8n.io/workflows/2852",
    hubspot: "https://n8n.io/workflows/7233",
    leadResearch: "https://n8n.io/workflows/5938",
  },
} as const;

export function hasUrl(url: string | undefined | null): url is string {
  return Boolean(url && url.trim().length > 0);
}
