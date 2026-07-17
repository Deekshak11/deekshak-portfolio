/**
 * Canonical hire links — site, GitHub, LinkedIn, demos.
 * Update GitHub username/repos and Loom URLs here; UI hides empty demo slots.
 */

export const links = {
  site: "https://deekshak.site",
  email: "mailto:deekshakdk11@gmail.com",
  emailDisplay: "deekshakdk11@gmail.com",
  linkedin: "https://www.linkedin.com/in/deekshak-dk/",
  linkedinDisplay: "linkedin.com/in/deekshak-dk",

  /**
   * Set once the public GitHub profile/org exists.
   * Example: "https://github.com/deekshakdk11"
   */
  github: "" as string,
  githubDisplay: "GitHub",

  /** Live products */
  businessOs: "https://app.deekshak.site",

  /**
   * Loom (or other) demo videos — same URL on site, GitHub README, LinkedIn Featured.
   * Leave empty until recorded; buttons auto-hide.
   */
  demos: {
    businessOs: "" as string,
    showRate: "" as string,
    leadGen: "" as string,
  },

  /** Public repo URLs once pushed (no secrets). Empty = hide GitHub button. */
  repos: {
    businessOs: "" as string,
    showRate: "" as string,
    leadGen: "" as string,
    automationFoundations: "" as string,
  },
} as const;

export function hasUrl(url: string | undefined | null): url is string {
  return Boolean(url && url.trim().length > 0);
}
