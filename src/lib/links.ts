/**
 * Canonical hire links - site, GitHub, LinkedIn, demos.
 * GitHub: Deekshak11 - public portfolio repos rebuilt from real project sources.
 * No third-party template marketplace links.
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
    /** HVAC voice agent — latest two public videos on @deek-shak. Resume scanner excluded. */
    voiceAgentDaytime: "https://www.youtube.com/watch?v=plnW4h-F1t4",
    voiceAgentAfterHours: "https://www.youtube.com/watch?v=4CNmYzvxe9U",
    /** Self-hosted player on the portfolio (Featured / Work modal). */
    businessOs: "/demos/business-os-demo.mp4",
    /**
     * Share / resume / external “watch demo” links.
     * Prefer this over #flagship (hash does not auto-play the video).
     */
    businessOsYoutube: "https://youtu.be/VIuVrRgLn9c",
    showRate: "" as string,
    leadGen: "" as string,
  },

  repos: {
    businessOs: "https://github.com/Deekshak11/business-os",
    portfolio: "https://github.com/Deekshak11/deekshak-portfolio",
    agencyOs: "https://github.com/Deekshak11/agency-os",
    showRate: "https://github.com/Deekshak11/show-rate-guardian",
    signalOs: "https://github.com/Deekshak11/signal-os",
    automationSystems: "https://github.com/Deekshak11/automation-systems",
    /** @deprecated use agencyOs */
    leadGen: "https://github.com/Deekshak11/agency-os",
    n8nAutomations: "https://github.com/Deekshak11/automation-systems",
  },
} as const;

export function hasUrl(url: string | undefined | null): url is string {
  return Boolean(url && url.trim().length > 0);
}
